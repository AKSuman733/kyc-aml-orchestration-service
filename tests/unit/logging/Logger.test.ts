import { Logger } from "../../../src/application/logging/Logger";

describe("Logger", () => {
  it("logger has info and error methods", () => {
    const logger = new Logger();
    expect(logger.info).toBeDefined();
    expect(logger.error).toBeDefined();
  });
});
