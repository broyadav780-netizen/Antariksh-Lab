import { readFile } from "node:fs/promises";
import vm from "node:vm";

const root = new URL("../", import.meta.url);
const projects = [
  { name: "KakshaBoard", file: "KakshaBoard/index.html", required: ["id=\"topics\"", "id=\"examDate\"", "id=\"flash\"", "id=\"question\"", "id=\"reset\"", "localStorage"] },
  { name: "GrahaLok", file: "GrahaLok/index.html", required: ["<canvas", "id=\"play\"", "id=\"orbits\"", "id=\"speed\"", "id=\"zoom\"", "id=\"reset\"", "Orbit sizes are scaled for viewing"] },
  { name: "UdaanPick", file: "UdaanPick/index.html", required: ["SAMPLE SCORES", "id=\"cheapest\"", "id=\"heaviest\"", "id=\"reliable\"", "id=\"reset\"", "id=\"ranking\"", "id=\"why\""] },
];

for (const project of projects) {
  const html = await readFile(new URL(project.file, root), "utf8");
  for (const token of project.required) {
    if (!html.includes(token)) throw new Error(project.name + ": missing required feature marker " + token);
  }
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  if (!scripts.length) throw new Error(project.name + ": no inline JavaScript found");
  for (const [, source] of scripts) new vm.Script(source, { filename: project.name + "/index.html" });
  console.log("OK " + project.name + ": required hooks present; JavaScript parses");
}
for (const file of ["index.html", "README.md", "LICENSE", "KakshaKosh/NOTEBOOK.md"]) await readFile(new URL(file, root));
console.log("Antariksh Lab structure check passed.");
