import { mkdir, readFile, writeFile } from "node:fs/promises";

const out = new URL("./dist/", import.meta.url);
const source = await readFile(new URL("./scnet.agent.mjs", import.meta.url), "utf8");
const dev = source.replace("const dev = false;", "const dev = true;");
if (dev === source) throw new Error("Cannot select the SCNet Dev profile");
await mkdir(out, { recursive: true });
await writeFile(new URL("scnet.agent.mjs", out), source);
await writeFile(new URL("scnet-dev.agent.mjs", out), dev);
