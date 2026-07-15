export class PiiRedactor {
  redact(data: any): any {
    if (!data) return data;

    const clone = JSON.parse(JSON.stringify(data));

    const fields = ["aadhaar", "pan", "phone", "email", "password"];

    for (const field of fields) {
      if (clone[field]) {
        clone[field] = "***REDACTED***";
      }
    }

    return clone;
  }
}

