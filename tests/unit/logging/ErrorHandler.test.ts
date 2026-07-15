import { errorHandler } from "../../../src/presentation/api/middleware/errorHandler";
import { NotFoundError } from "../../../src/domain/errors/NotFoundError";

describe("errorHandler", () => {
  it("returns 404 for NotFoundError", () => {
    const status = jest.fn();
    const json = jest.fn();

    const res: any = {
      status: (code: number) => {
        status(code);
        return { json };
      },
    };

    const req: any = { correlationId: "corr-1" };

    errorHandler(new NotFoundError("Customer"), req, res, jest.fn());

    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith({
      success: false,
      correlationId: "corr-1",
      message: "Customer not found",
    });
  });

  it("returns 500 for unknown errors", () => {
    const status = jest.fn();
    const json = jest.fn();

    const res: any = {
      status: (code: number) => {
        status(code);
        return { json };
      },
    };

    const req: any = { correlationId: "corr-2" };

    errorHandler(new Error("boom"), req, res, jest.fn());

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith({
      success: false,
      correlationId: "corr-2",
      message: "Internal Server Error",
    });
  });
});
