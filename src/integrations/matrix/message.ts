// import { client } from ".";
import { config } from "../../config";
import type { ValidConfig } from "../../config/config.schema";
import { isFeatureEnabled } from "../../helpers/featureFlags";
import { logger } from "../../logger";
import { getApplications } from "../../modules/applications/applications.logic";
import { getDeployments } from "../../modules/deployments/deployments.logic";
import { getMachine } from "../../modules/machines/machines.logic";
import { getOperatingSystems } from "../../modules/operatingSystems/operatingSystems.logic";
import type { Task } from "../../modules/tasks/tasks.schema";
import { DateTime } from "luxon";

type MessageTemplates = "updateScheduled" | "updateFailed" | "updateSuccess" | "taskCompleted" | "taskFailed";

type AbstractMessageParams = {
  task: Task;
  [index: string]: any;
};

type TaskFailedMessageParams = AbstractMessageParams & {
  errorMsg?: string;
};

type UpdateScheduledMessageParams = AbstractMessageParams & {
  scheduleTime: DateTime;
};

type TaskCompletedMessageParams = AbstractMessageParams & {};

type UpdateSuccessMessageParams = AbstractMessageParams & {};

type UpdateFailedMessageParams = AbstractMessageParams & {};

type MessageTemplate<MessageParams> = {
  (params: MessageParams): Promise<string>;
};

const sharedMessage = async (task: Task) => {
  const machine = await getMachine({ id: task.machine_id });
  return `<b>Task:</b> ${task.id}<br>
  <b>Command:</b> ${task.options.command}<br>
  <b>Machine:</b> ${machine.fqdn}<br>`;
};

const updateScheduled: MessageTemplate<UpdateScheduledMessageParams> = async (
  params: UpdateScheduledMessageParams
) => {
  const { task, scheduleTime } = params;

  const updateTarget = task.deployment_id ? "application" : "operatingSystem";

  let autoUpdate = false,
    deployment,
    application,
    os;

  const machine = await getMachine({ id: task.machine_id });

  if (updateTarget === "application") {
    [deployment] = await getDeployments({ id: task.deployment_id });
    [application] = await getApplications({ id: deployment.application_id });
    autoUpdate = deployment.auto_update;
  } else {
    [os] = await getOperatingSystems({ id: machine.operating_system_id });
    autoUpdate = true;
    // autoUpdate = machine.
  }

  return `
      <h1>Update Notification</h1>
      <p>Update available for ${task.deployment_id ? `Application: ${application?.name} @ ${machine.fqdn}` : `Operating System: ${os?.name} @ ${machine.fqdn}`}</p>
      <p>${autoUpdate ? `Update scheduled for ${scheduleTime.toLocaleString(DateTime.DATETIME_SHORT)}` : "Auto update disabled, schedule manually"}</p>
      <p>TaskId: ${task.id}</p>
      `;
};

const updateFailed: MessageTemplate<UpdateFailedMessageParams> = async (
  params: UpdateFailedMessageParams
) => {
  return "failed";
};

const updateSuccess: MessageTemplate<UpdateSuccessMessageParams> = async (
  params: UpdateSuccessMessageParams
) => {
  return `<h1>Update Success</h1>`;
};

const taskCompleted: MessageTemplate<TaskCompletedMessageParams> = async (
  params: TaskCompletedMessageParams
) => {
  return `<h1>Task completed</h1>`;
};

const taskFailed: MessageTemplate<TaskFailedMessageParams> = async (params: TaskFailedMessageParams) => {
  const { task, errorMsg } = params;
  const [os] = task.options.operating_system_id
    ? await getOperatingSystems({ id: task.options.operating_system_id })
    : [undefined];
  const [application] = task.options.application_id
    ? await getApplications({ id: task.options.application_id })
    : [undefined];
  return `<h1>Task failed</h1>
  <p>${errorMsg}</p>
  <p>
  ${await sharedMessage(task)}
  ${
    application
      ? `
  <br><b>Application:</b> ${application.name}`
      : ""
  }
  ${
    os
      ? `
  <br><b>Operating System:</b> ${os.name}`
      : ""
  }
  </p>
  `;
};

const messageTemplates = {
  updateScheduled,
  updateFailed,
  updateSuccess,
  taskCompleted,
  taskFailed
};

export async function sendMessage<ParamType extends AbstractMessageParams>(
  kind: MessageTemplates,
  params: ParamType
) {
  if (isFeatureEnabled("matrix")) {
    if (messageTemplates[kind] === undefined) {
      throw new Error(`Message kind ${kind} does not exists`);
    }

    /* @ts-ignore */
    const template: MessageTemplate<ParamType> = messageTemplates[kind];

    const roomId = (config as ValidConfig).MATRIX_ROOM_ID;

    if (!roomId) throw new Error("Missing matrix room ID");

    const txnIdPath = "./txnId.json";
    const txnIdFile = Bun.file(txnIdPath);
    if (!(await txnIdFile.exists())) {
      await Bun.write(txnIdFile, JSON.stringify({ txnId: 0 }));
    }

    let { txnId } = await txnIdFile.json();

    // await client.sendHtmlText(roomId, await template(params));
    const res = await fetch(
      `${(config as ValidConfig).MATRIX_HOMESERVER_URL}/_matrix/client/v3/rooms/${roomId}/send/m.room.message/${txnId++}`,
      {
        method: "PUT",
        headers: { Authorization: `Bearer ${(config as ValidConfig).MATRIX_ACCESS_TOKEN}` },
        body: JSON.stringify({
          format: "org.matrix.custom.html",
          body: await template(params),
          formatted_body: await template(params),
          msgtype: "m.text"
        })
      }
    );

    if (res.status >= 400) {
      logger.error(res.statusText);
    } else {
      Bun.write(txnIdFile, JSON.stringify({ txnId }));
    }
  } else {
    logger.info("Not sending matrix message because of disabled feature flag");
  }
}

/* messages

update scheduled for tonight

error performing update

*/
