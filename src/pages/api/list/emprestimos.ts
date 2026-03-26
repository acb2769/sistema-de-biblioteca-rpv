import fs from "fs";
import path from "path";

const filePath = path.join(
  process.cwd(),
  "src",
  "pages",
  "api",
  "bd.json"
);

export default function handler(req, res) {
  const jsonData = fs.readFileSync(filePath, "utf-8");
  const parsed = JSON.parse(jsonData);

  res.status(200).json({
    emprestimos: parsed.emprestimos ?? []
  });
}