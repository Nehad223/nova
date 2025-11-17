import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// الوصول الحقيقي لمجلد /data أينما كان مكان الملف
const dataPath = path.join(__dirname, "..", "data");

export async function readJSON(file) {
  try {
    const filePath = path.join(dataPath, file);
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("readJSON ERROR:", err);
    throw err;
  }
}

export async function writeJSON(file, data) {
  try {
    const filePath = path.join(dataPath, file);
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("writeJSON ERROR:", err);
    throw err;
  }
}
