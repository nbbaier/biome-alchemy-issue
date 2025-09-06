/// <reference types="@types/node" />

import alchemy from "alchemy";
import { Worker } from "alchemy/cloudflare";

const app = await alchemy("biome-alchemy-issue");

export const worker = await Worker("worker", {
name: `${app.name}-${app.stage}`,
  entrypoint: "src/worker.ts",
});

console.log(worker.url);
await app.finalize();
