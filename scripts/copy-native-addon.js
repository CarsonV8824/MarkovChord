import { copyFile } from "node:fs/promises";

await copyFile(
    new URL("../build/Release/addon.node", import.meta.url),
    new URL("../src/native/addon.node", import.meta.url)
);
