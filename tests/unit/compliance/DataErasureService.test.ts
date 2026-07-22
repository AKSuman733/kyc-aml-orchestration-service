import { DataErasureService } from "../../../src/application/compliance/DataErasureService";
import { LegalHold } from "../../../src/domain/compliance/LegalHold";

describe("DataErasureService", () => {
  const scheduler = {
    schedule: jest.fn(),
  };

  const repository = {
    erase: jest.fn(),
    anonymiseCustomer: jest.fn(),
  };

  const holdService = {
    evaluate: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should COMPLETED when no hold", async () => {
    holdService.evaluate.mockResolvedValue({
      hold: LegalHold.NONE,
      canErase: true,
      canAnonymise: false,
      reason: "No legal hold.",
    });

    const service = new DataErasureService(
      holdService as any,
      repository as any,
      scheduler as any,
    );

    const result = await service.erase({
      customerId: "c1",
      requestedBy: "u1",
      reason: "r1",
      requestDate: new Date("2020-01-01"),
    });

    expect(result.status).toBe("COMPLETED");
    expect(repository.erase).toHaveBeenCalledWith("c1");
  });

  it("should PARTIAL and schedule when hold is PMLA", async () => {
    holdService.evaluate.mockResolvedValue({
      hold: LegalHold.PMLA,
      canErase: false,
      canAnonymise: true,
      reason: "PMLA retention period active.",
    });

    const service = new DataErasureService(
      holdService as any,
      repository as any,
      scheduler as any,
    );

    const result = await service.erase({
      customerId: "c1",
      requestedBy: "u1",
      reason: "r1",
      requestDate: new Date("2020-01-01"),
    });

    expect(result.status).toBe("PARTIAL");
    expect(repository.anonymiseCustomer).toHaveBeenCalledWith("c1");
    expect(scheduler.schedule).toHaveBeenCalledWith("c1");
    expect(result.nextReview).toBeInstanceOf(Date);
  });

  it("should SCHEDULED for INVESTIGATION", async () => {
    holdService.evaluate.mockResolvedValue(LegalHold.INVESTIGATION);

    const service = new DataErasureService(
      holdService as any,
      repository as any,
      scheduler as any,
    );

    const result = await service.erase({
      customerId: "c1",
      requestedBy: "u1",
      reason: "r1",
      requestDate: new Date("2020-01-01"),
    });

    expect(result.status).toBe("SCHEDULED");
    expect(scheduler.schedule).toHaveBeenCalledWith("c1");
  });

  it("should SCHEDULED for ACTIVE_LOAN", async () => {
    holdService.evaluate.mockResolvedValue(LegalHold.ACTIVE_LOAN);

    const service = new DataErasureService(
      holdService as any,
      repository as any,
      scheduler as any,
    );

    const result = await service.erase({
      customerId: "c1",
      requestedBy: "u1",
      reason: "r1",
      requestDate: new Date("2020-01-01"),
    });

    expect(result.status).toBe("SCHEDULED");
    expect(scheduler.schedule).toHaveBeenCalledWith("c1");
  });
});
