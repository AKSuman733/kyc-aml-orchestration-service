import { randomUUID } from "crypto";
import { KycStatus } from "../enums/KycStatus";

export class Customer {
  readonly id: string;

  firstName: string;

  lastName: string;

  email: string;

  phone: string;

  aadhaarNumber?: string;

  panNumber?: string;

  kycStatus: KycStatus;

  riskScore: number;

  createdAt: Date;

  updatedAt: Date;

  constructor(data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    aadhaarNumber?: string;
    panNumber?: string;
  }) {
    this.id = randomUUID();

    this.firstName = data.firstName;

    this.lastName = data.lastName;

    this.email = data.email;

    this.phone = data.phone;

    this.aadhaarNumber = data.aadhaarNumber;

    this.panNumber = data.panNumber;

    this.kycStatus = KycStatus.PENDING;

    this.riskScore = 0;

    this.createdAt = new Date();

    this.updatedAt = new Date();

    this.validate();
  }

  validate() {
    if (!this.firstName.trim()) throw new Error("First name is required");

    if (!this.lastName.trim()) throw new Error("Last name is required");

    if (!this.email.includes("@")) throw new Error("Invalid email");

    if (this.phone.length != 10) throw new Error("Phone must be 10 digits");
  }

  updateRisk(score: number) {
    if (score < 0 || score > 100)
      throw new Error("Risk score must be between 0 and 100");

    this.riskScore = score;

    this.updatedAt = new Date();
  }

  verifyKyc() {
    this.kycStatus = KycStatus.VERIFIED;

    this.updatedAt = new Date();
  }
}
