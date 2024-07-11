import { migration_0000_up } from "./migration_0000_up";
import { migration_0001_up } from "./migration_0001_up";
import { migration_0002_up } from "./migration_0002_up";
import { migration_0003_up } from "./migration_0003_up";
import { migration_0004_up } from "./migration_0004_up";
import { migration_0005_up } from "./migration_0005_up";
import { migration_0006_up } from "./migration_0006_up";
import { migration_0007_up } from "./migration_0007_up";
import { migration_0008_up } from "./migration_0008_up";
import { migration_0009_up } from "./migration_0009_up";

export const upVersions = [
  migration_0000_up,
  migration_0001_up,
  migration_0002_up,
  migration_0003_up,
  migration_0004_up,
  migration_0005_up,
  migration_0006_up,
  migration_0007_up,
  migration_0008_up,
  migration_0009_up
];

export const downVersions = [];
