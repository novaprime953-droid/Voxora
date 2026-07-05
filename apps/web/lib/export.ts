export function downloadCsv(filename: string, rows: Array<Record<string, unknown>>) {
  if (!rows.length) {
    return;
  }

  const headers = Object.keys(rows[0]);
  const csvRows = [headers.join(',')];

  rows.forEach((row) => {
    const values = headers.map((field) => {
      const value = row[field];
      if (value === null || value === undefined) return '""';
      const escaped = String(value).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  });

  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function downloadExcel(filename: string, rows: Array<Record<string, unknown>>) {
  if (!rows.length) {
    return;
  }

  const headers = Object.keys(rows[0]);
  const htmlRows = rows.map((row) =>
    `<tr>${headers
      .map((field) => `<td>${String(row[field] ?? '')}</td>`)
      .join('')}</tr>`,
  );
  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body><table><thead><tr>${headers
    .map((header) => `<th>${header}</th>`)
    .join('')}</tr></thead><tbody>${htmlRows.join('')}</tbody></table></body></html>`;
  const blob = new Blob([html], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename.endsWith('.xls') ? filename : `${filename}.xls`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function printSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (!element) return;
  const printWindow = window.open('', '_blank');

  if (!printWindow) return;
  printWindow.document.write(`<!DOCTYPE html><html><head><title>Print</title><style>body{font-family:Inter,sans-serif;color:#111827;}table{border-collapse:collapse;width:100%;}th,td{border:1px solid #ccc;padding:8px;text-align:left;}</style></head><body>${element.innerHTML}</body></html>`);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
}
