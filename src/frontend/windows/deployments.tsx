import { getDeploymentsForTreeView } from "../../modules/deployments/deployments.logic";
import { TreeViewExpandable } from "../components/treeViewExpandable";
import { Window } from "../components/window";

const deploymentsByHypervisor: { [index: string]: any } = {};

async function useEffect() {
  const deployments = await getDeploymentsForTreeView();

  deployments.forEach((deployment) => {
    if (deployment.hypervisor_fqdn) {
      if (deploymentsByHypervisor[deployment.hypervisor_fqdn]) {
        deploymentsByHypervisor[deployment.hypervisor_fqdn].push(deployment);
      } else {
        deploymentsByHypervisor[deployment.hypervisor_fqdn] = [deployment];
      }
    } else {
      if (deploymentsByHypervisor["baremetal"]) {
        deploymentsByHypervisor["baremetal"].push(deployment);
      } else {
        deploymentsByHypervisor["baremetal"] = [deployment];
      }
    }
  });
}

await useEffect();

export const DeploymentsWindow = (props: any) => {
  return (
    <Window title="Deployments">
      <aside>
        <ul class="tree-view">
          {/* {Object.entries(deploymentsByHypervisor).forEach((k,v) => (
          <TreeViewExpandable sectionName={k} sectionItems={v}/>
        ))} */}
          {deploymentsByHypervisor.baremetal ? (
            <TreeViewExpandable
              sectionName="Baremetal"
              // sectionItems={[{ id: "124", name: "test-compiter", machine_fqdn: "hostname" }]}
              sectionItems={deploymentsByHypervisor.baremetal}
            />
          ) : (
            ""
          )}

          <li>
            <details open>
              <summary>Oerenburg</summary>
              <ul>
                <li
                  class="selectable"
                  aria-selected="false"
                  data-deployment-id="3655779f-72e5-4535-b944-f5e8ccbe55d6"
                >
                  OPNsense @ 123
                </li>
                <li class="selectable" aria-selected="false">
                  <a href="#">OPNsense @ 123</a>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </aside>
      <div style="width: 100%">
        <menu role="tablist">
          <li role="tab" aria-selected="true">
            <a>Overview</a>
          </li>
          <li role="tab">
            <a href="#tabs">Shell</a>
          </li>
          <li role="tab">
            <a href="#tabs">Logs</a>
          </li>
        </menu>
        <div id="overview-tab" class="window" role="tabpanel" style="display: block">
          <div class="window-body tab-window-body">
            <h2>OVERVIEW</h2>
          </div>
        </div>
        <div id="shell-tab" class="window" role="tabpanel">
          <div class="window-body tab-window-body">
            <div id="terminal"></div>
            <script src="/assets/xterm.js"></script>
            <script type="module" src="./assets/terminal.js"></script>
          </div>
        </div>
        <div id="logs-tab" class="window" role="tabpanel">
          <div class="window-body tab-window-body">
            <h2>LOGS</h2>
          </div>
        </div>
      </div>
    </Window>
  );
};
