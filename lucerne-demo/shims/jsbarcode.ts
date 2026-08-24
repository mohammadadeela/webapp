export default function JsBarcode(target: SVGElement, value: string) {
  target.setAttribute("viewBox", "0 0 180 52");
  target.innerHTML = `<rect width="180" height="52" fill="white"/><g fill="black">${Array.from(value || "123456789").map((_, i) => `<rect x="${6 + i * 8}" y="5" width="${i % 3 + 1}" height="34"/>`).join("")}</g><text x="90" y="49" text-anchor="middle" font-size="9">${value}</text>`;
  return target;
}
