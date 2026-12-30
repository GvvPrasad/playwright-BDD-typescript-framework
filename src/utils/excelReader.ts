import * as XLSX from "xlsx";
import { resolve } from "path";

const workbookPath = resolve(__dirname, "../../testdata/testdata.xlsx");
let cachedRow: Record<string, unknown> | undefined;

function getFirstRow(): Record<string, unknown> {
  if (!cachedRow) {
    const workbook = XLSX.readFile(workbookPath);
    const worksheet = workbook.Sheets["Sheet1"];

    if (!worksheet) {
      throw new Error('Worksheet "Sheet1" was not found in the test data workbook');
    }

    [cachedRow] = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, {
      defval: "",
    });
  }

  if (!cachedRow) {
    throw new Error("The test data workbook does not contain a data row");
  }

  return cachedRow;
}

export function getTestData(testDataKey: string): string {
  const value = getFirstRow()[testDataKey];

  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Test data value "${testDataKey}" was not found or is empty`);
  }

  return value.trim();
}
