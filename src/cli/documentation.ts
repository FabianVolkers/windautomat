import { zodToJsonSchema } from "zod-to-json-schema";
import { logger } from "../logger";
import { $ } from "bun";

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

async function generateJsonSchema(enabledMethods: any) {
  const schemas: { [index: string]: any } = {};

  for (const methodName in enabledMethods) {
    console.log(methodName);
    const [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      const schemaName = `${module}${operation.charAt(0).toUpperCase() + operation.slice(1)}DTOSchema`;

      const schemaModule = `${module}s.schema`;

      const schemaFilePath = `./src/modules/${module}s/${schemaModule}.ts`;
      const schemaFile = Bun.file(schemaFilePath);

      if (await schemaFile.exists()) {
        const schema = (await import(schemaFilePath.replace("./src", "..")))[schemaName];
        if (schema) schemas[schemaName] = schema;
      } else {
        logger.warn(`No schema found for ${operation} ${module} at ${schemaFilePath}`);
      }
    }
  }

  for (const [schemaName, schema] of Object.entries(schemas)) {
    logger.debug(`Writing ${schemaName} to file`);
    const jsonSchema = zodToJsonSchema(schema, schemaName);
    await Bun.write(`./docs/api/schemas/${schemaName}.json`, JSON.stringify(jsonSchema));
  }

  await $`bun run prettier ./docs/api/schemas --write`;
}

async function generateExamples(enabledMethods: any) {
  for (const methodName in enabledMethods) {
    const [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      const examplePath = `./src/modules/${module}s/__tests__/data/${module}s.${operation}.input.json`;
      const exampleFile = Bun.file(examplePath);
      if (await exampleFile.exists()) {
        // const example = await import(examplePath.replace("./src", ".."))
        const example = await exampleFile.json();
        await Bun.write(`./docs/api/examples/${module}s.${operation}.json`, JSON.stringify(example));
      } else {
        logger.warn(`No example found for ${operation} ${module}`);
      }
    }
  }

  await $`bun run prettier ./docs/api/examples --write `;
}

async function generateResults(enabledMethods: any) {
  for (const methodName in enabledMethods) {
    const [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      const resultPath = `./src/modules/${module}s/__tests__/data/${module}s.${operation}.output.json`;
      const resultFile = Bun.file(resultPath);
      if (await resultFile.exists()) {
        // const result = await import(resultPath.replace("./src", ".."))
        const result = await resultFile.json();
        await Bun.write(`./docs/api/results/${module}s.${operation}.json`, JSON.stringify(result));
      } else {
        logger.warn(`No result found for ${operation} ${module}`);
      }
    }
  }

  await $`bun run prettier ./docs/api/results --write `;
}

async function generateMarkdown(enabledMethods: any) {
  const baseMarkdown = `# JSON-RPC Methods

All JSON-RPC methods are available at the following endpoint.

\`\`\`
POST https://windautomat.windreserve.de/json-rpc
\`\`\`

## Contents

`;

  let tableOfContents = "";
  let modulesMarkdown = "";
  let currentModule = "";
  let n = 0;

  for (const methodName in enabledMethods) {
    const [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      if (currentModule !== module) {
        tableOfContents += `- [${module}](#${module})\n`;
        modulesMarkdown += `## ${module}\n\n`;
        currentModule = module;
      }
      const schemaFile = Bun.file(
        `./docs/api/schemas/${module}${operation.charAt(0).toUpperCase() + operation.slice(1)}DTOSchema.json`
      );
      let schemaJson;
      if (await schemaFile.exists()) schemaJson = await schemaFile.text();

      const exampleFile = Bun.file(`./docs/api/examples/${module}s.${operation}.json`);
      let exampleJson;
      if (await exampleFile.exists()) exampleJson = await exampleFile.text();

      const resultFile = Bun.file(`./docs/api/results/${module}s.${operation}.json`);
      let resultJson;
      if (await resultFile.exists()) resultJson = await resultFile.text();

      tableOfContents += `\t- [${methodName}](#${methodName})
\t\t- [DTO Schema](#dto-schema${n ? `-${n}` : ""})
\t\t- [Example](#example${n ? `-${n}` : ""})
\t\t- [Result](#result${n ? `-${n}` : ""})
`;

      modulesMarkdown += `### ${methodName}

#### DTO Schema

\`\`\`json
${schemaJson}
\`\`\`

#### Example

\`\`\`json
${exampleJson}
\`\`\`

#### Results

\`\`\`json
${resultJson}
\`\`\`

`;
      n++;
    }
  }

  const markdown = `${baseMarkdown}${tableOfContents}${modulesMarkdown}`;

  await Bun.write("./docs/api/methods.md", markdown);

  await $`bun run prettier ./docs/api/methods.md --write`;
}

async function generate() {
  const { enabledRPCMethods } = await import("../modules/enabledRPCMethods");
  // generate json schema for types
  await generateJsonSchema(enabledRPCMethods);

  // generate examples
  await generateExamples(enabledRPCMethods);

  // generate results
  await generateResults(enabledRPCMethods);

  await generateMarkdown(enabledRPCMethods);
}

export const documentationCliMethods = {
  generate
};
