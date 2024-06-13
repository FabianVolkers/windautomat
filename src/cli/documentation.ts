import { zodToJsonSchema } from "zod-to-json-schema";
import { logger } from "../logger";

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

      try {
        const schema = (await import(`../modules/${module}s/${schemaModule}`))[schemaName];
        if (schema) schemas[schemaName] = schema;
      } catch (e) {
        console.log(e);
      }
    }
  }

  for (const [schemaName, schema] of Object.entries(schemas)) {
    logger.debug(`Writing ${schemaName} to file`);
    const jsonSchema = zodToJsonSchema(schema, schemaName);
    await Bun.write(`./docs/api/schemas/${schemaName}.json`, JSON.stringify(jsonSchema));
  }
}

async function generateExamples(enabledMethods: any) {
  for (const methodName in enabledMethods) {
  }
}

async function generate() {
  const { enabledRPCMethods } = await import("../modules/enabledRPCMethods");
  // generate json schema for types
  await generateJsonSchema(enabledRPCMethods);

  // generate examples
  await generateExamples(enabledRPCMethods);
}

export const documentationCliMethods = {
  generate
};
