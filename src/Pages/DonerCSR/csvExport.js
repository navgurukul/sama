/**
 * Client-side CSV export helper with UTF-8 BOM for clean Excel compatibility.
 */
export const downloadCsv = (filename, headers, rows) => {
  const escapeCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const csvLines = [
    headers.map(escapeCell).join(","),
    ...(rows || []).map((row) => row.map(escapeCell).join(",")),
  ];
  const blob = new Blob(["\uFEFF" + csvLines.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const toCsvFilename = (label, suffix = "data") => {
  const slug = String(label || suffix)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `${slug || suffix}.csv`;
};
