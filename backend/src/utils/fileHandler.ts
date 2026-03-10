import fs from "fs/promises";

export async function readJSON(path: string) {
    const data = await fs.readFile(path, "utf-8");
    return JSON.parse(data);
}

export async function writeJSON(path: string, data: any) {
    await fs.writeFile(path, JSON.stringify(data, null, 4));
}