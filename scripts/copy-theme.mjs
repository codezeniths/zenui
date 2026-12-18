import { cpSync } from "node:fs";

cpSync("src/theme/styles", "dist/theme/styles", { recursive: true });
