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

async function formatJson(jsonObject: any) {
  const formattedJson = await prettier.format(JSON.stringify(jsonObject), {
    config: "./.prettierrc.json",
    parser: "json"
  });
  return formattedJson;
}

async function generateJsonSchemas(enabledMethods: any) {
  const schemas: { [index: string]: any } = {};

  for (const methodName in enabledMethods) {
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
        tableOfContents += `- [${module}](#${module})
`;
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

      tableOfContents += `    - [${methodName}](#${methodName})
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

  await $`bun run prettier ./docs/api/methods.md --tab-width 4 --write`;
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
    const [operation, module] = parseMethodName(methodName);
    if (operation && module) {
      const paramSchema = await generateParamJsonSchema(operation, module);
      const example = await generateExample(operation, module);
      const result = await generateResult(operation, module);

      if (currentModule !== module) {
        tableOfContents += `- [${module}](#${module})\n`;
        modulesMarkdown += `## ${module}\n\n`;
        currentModule = module;
      }

      tableOfContents += `    - [${methodName}](#${methodName})\n`;

      modulesMarkdown += `### ${methodName}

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
  }

  const markdown = `${baseMarkdown}${tableOfContents}${modulesMarkdown}`;

  await Bun.write("./docs/methods.md", markdown);

  await $`bun run prettier ./docs/methods.md --tab-width 4 --write`;
  return;
  // generate json schema for types
  await generateJsonSchemas(enabledRPCMethods);

  // generate examples
  await generateExamples(enabledRPCMethods);

  // generate results
  await generateResults(enabledRPCMethods);

  await generateMarkdown(enabledRPCMethods);
}

export const documentationCliMethods = {
  generate
};
