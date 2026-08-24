class Worksheet { columns: any[] = []; addRow(_: any) {} getRow() { return { font: {}, fill: {} }; } }
class Workbook { addWorksheet() { return new Worksheet(); } xlsx = { writeBuffer: async () => new ArrayBuffer(8) }; }
export default { Workbook };
export { Workbook };
