import type { ZodFirstPartyTypeKind } from "zod";

export function getIncorrectType(type: ZodFirstPartyTypeKind) {
  switch (type) {
    case "ZodString":
      return 177;
    case "ZodBoolean":
      return "maybe";
  }
}
