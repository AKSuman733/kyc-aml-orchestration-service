export class CkycXmlParser {
  extractKIN(xml: string): string {
    const match = xml.match(/<KIN>(.*?)<\/KIN>/);

    return match?.[1] ?? "";
  }

  extractDocument(xml: string): string {
    const lastOpenIndex = xml.lastIndexOf("<Document>");
    if (lastOpenIndex === -1) {
      return "";
    }

    const remaining = xml.substring(lastOpenIndex + "<Document>".length);
    const closeIndex = remaining.indexOf("</Document>");

    if (closeIndex === -1) {
      return "";
    }

    return remaining.substring(0, closeIndex).trim();
  }
}
