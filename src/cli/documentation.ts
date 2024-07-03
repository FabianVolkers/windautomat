import { zodToJsonSchema } from "zod-to-json-schema";
import { logger } from "../logger";
import { $ } from "bun";
import * as prettier from "prettier";

function parseMethodName(methodName: string) {
  const methodRegex = /(create|get|update|delete)([A-Z][a-zA-Z]+)/;
  const match = methodName.match(methodRegex);

  if (match) {
    const [operation, module] = [match[1], match[2]];
    const moduleNamePascalCase = module.charAt(0).toLowerCase() + module.slice(1);

    return [operation, moduleNamePascalCase];
  }

  return [];
}

function correctModuleOperation(module: string, operation: string) {
  if (module.endsWith("s")) {
    operation = "getMany";
    module = module.slice(0, module.length - 1);
  } else if (operation === "get") {
    operation = "getOne";
  }

  return [module, operation];
}

async function formatJson(jsonObject: any) {
  const formattedJson = await prettier.format(JSON.stringify(jsonObject), {
    config: "./.prettierrc.json",
    parser: "json"
  });
  return formattedJson;
}

async function generateParamJsonSchema(operation: string, module: string) {
  let schema;

  const schemaName = `${module}${operation.charAt(0).toUpperCase() + operation.slice(1)}DTOSchema`;

  const schemaModule = `${module}s.schema`;

  const schemaFilePath = `./src/modules/${module}s/${schemaModule}.ts`;
  const schemaFile = Bun.file(schemaFilePath);

  if (await schemaFile.exists()) {
    schema = (await import(schemaFilePath.replace("./src", "..")))[schemaName];
  } else {
    logger.warn(`No schema found for ${operation} ${module} at ${schemaFilePath}`);
  }

  if (schema) {
    const jsonSchema = zodToJsonSchema(schema, schemaName);
    const formattedSchema = await formatJson(jsonSchema);
    return formattedSchema;
  } else {
    logger.warn(`No schema found for ${operation} ${module} at ${schemaFilePath}`);
  }
}

async function generateExample(operation: string, module: string) {
  const examplePath = `./src/modules/${module}s/__tests__/data/${module}s.${operation}.input.json`;
  const exampleFile = Bun.file(examplePath);
  if (await exampleFile.exists()) {
    // const example = await import(examplePath.replace("./src", ".."))
    const example = await exampleFile.json();
    const formattedExample = await formatJson(example);
    return formattedExample;
  } else {
    logger.warn(`No example found for ${operation} ${module}`);
  }
}

async function generateResult(operation: string, module: string) {
  const resultPath = `./src/modules/${module}s/__tests__/data/${module}s.${operation}.output.json`;
  const resultFile = Bun.file(resultPath);
  if (await resultFile.exists()) {
    // const result = await import(resultPath.replace("./src", ".."))
    const result = await resultFile.json();
    const formattedResult = await formatJson(result);
    return formattedResult;
  } else {
    logger.warn(`No result found for ${operation} ${module}`);
  }
}

function generateMethodMarkdown(
  methodName?: string,
  paramSchema?: string,
  example?: string,
  result?: string
) {
  return `### ${methodName}

  #### DTO Schema
  
  \`\`\`json
  ${paramSchema}
  \`\`\`
  
  #### Example
  
  \`\`\`json
  ${example}
  \`\`\`
  
  #### Results
  
  \`\`\`json
  ${result}
  \`\`\`
  
  `;
}

const baseMarkdown = `# JSON-RPC Methods

All JSON-RPC methods are available at the following endpoint.

\`\`\`
POST https://windautomat.windreserve.de/json-rpc
\`\`\`

## Contents

`;

async function generate() {
  const { enabledRPCMethods } = await import("../modules/enabledRPCMethods");

  let tableOfContents = "";
  let modulesMarkdown = "";
  let currentModule = "";
  let n = 0;

  for (const methodName in enabledRPCMethods) {
    let [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      [module, operation] = correctModuleOperation(module, operation);
      const paramSchema = await generateParamJsonSchema(operation, module);
      const example = await generateExample(operation, module);
      const result = await generateResult(operation, module);

      if (currentModule !== module) {
        tableOfContents += `- [${module}](#${module.toLowerCase()})\n`;
        modulesMarkdown += `## ${module}\n\n`;
        currentModule = module;
      }

      tableOfContents += `    - [${methodName}](#${methodName.toLowerCase()})\n`;

      modulesMarkdown += generateMethodMarkdown(methodName, paramSchema, example, result);
    }
  }

  const markdown = `${baseMarkdown}${tableOfContents}${modulesMarkdown}`;

  await Bun.write("./docs/methods.md", markdown);

  await $`bun run prettier ./docs/methods.md --tab-width 4 --write`;
}

export const documentationCliMethods = {
  generate
};
