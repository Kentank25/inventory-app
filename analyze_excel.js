import { createRequire } from "module";
import * as fs from "fs";
import * as path from "path";

const require = createRequire(import.meta.url);
const XLSX = require("xlsx");

const currentDir = process.cwd();
const files = fs.readdirSync(currentDir);

// Target filename from user input
const targetFilenamePart = "DATA_PENJUALAN_TAHUN__2025";
const foundFile = files.find(
  (f) => f.includes(targetFilenamePart) && f.endsWith(".xlsx"),
);

if (!foundFile) {
  console.error(
    "Could not find the target Excel file. Available files:",
    files,
  );
  process.exit(1);
}

console.log(`Found file: ${foundFile}`);

const targetSheets = [
  "belanja",
  "penjualan",
  "list data",
  "list konsumen",
  "stock opname",
];

try {
  const workbook = XLSX.readFile(foundFile);
  const result = {};

  targetSheets.forEach((sheetName) => {
    const realSheetName = workbook.SheetNames.find(
      (s) => s.trim().toLowerCase() === sheetName.trim().toLowerCase(),
    );

    if (!realSheetName) {
      result[sheetName] = { found: false };
      return;
    }

    const sheet = workbook.Sheets[realSheetName];
    // Read raw data to preserve types
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

    if (rows.length === 0) {
      result[sheetName] = { found: true, empty: true };
      return;
    }

    const headers = rows[0];
    const sampleData = rows.slice(1, 4);

    result[sheetName] = {
      found: true,
      realName: realSheetName,
      columnCount: headers.length,
      rowCount: rows.length,
      headers: headers,
      sample: sampleData,
    };
  });

  // Write to file instead of stdout to avoid truncation/encoding issues
  fs.writeFileSync("excel_analysis.json", JSON.stringify(result, null, 2));
  console.log("Analysis complete. Saved to excel_analysis.json");
} catch (error) {
  console.error("Error analyzing file:", error);
  process.exit(1);
}
