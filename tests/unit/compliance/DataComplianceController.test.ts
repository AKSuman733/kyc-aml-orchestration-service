import { DataComplianceController } from "../../../src/presentation/controllers/DataComplianceController";

describe("DataComplianceController", () => {
  it("should return 200 with success and data", async () => {
    const service = {
      erase: jest.fn().mockResolvedValue({
        status: "COMPLETED",
        message: "Customer data erased.",
      }),
    };

    const controller = new DataComplianceController(service as any);

    const req: any = {
      body: { customerId: "c1" },
      correlationId: "corr-1",
    };

    const res: any = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    const next = jest.fn();

    await controller.erase(req, res, next);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      correlationId: "corr-1",
      data: { status: "COMPLETED", message: "Customer data erased." },
    });
    expect(next).not.toHaveBeenCalled();
  });
});

