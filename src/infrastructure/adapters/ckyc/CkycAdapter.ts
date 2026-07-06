import { randomUUID } from "crypto";

import { BaseVendorAdapter } from "../common/BaseVendorAdapter";

import { KycVendorPort } from "../../../domain/ports/KycVendorPort";

import { VerificationRequestDto } from "../../../domain/ports/dto/VerificationRequestDto";

import { VerificationResult } from "../../../domain/ports/dto/VerificationResult";

import { CallbackPayload } from "../../../domain/ports/dto/CallbackPayload";

import { HealthStatus } from "../../../domain/ports/dto/HealthStatus";

import { CkycSoapBuilder } from "./CkycSoapBuilder";

import { CkycXmlParser } from "./CkycXmlParser";

export class CkycAdapter extends BaseVendorAdapter implements KycVendorPort {
  private builder = new CkycSoapBuilder();

  private parser = new CkycXmlParser();

  async initiateVerification(
    request: VerificationRequestDto,
  ): Promise<VerificationResult> {
    const soap = this.builder.buildSearchEnvelope({
      firstName: "Demo",

      lastName: "Customer",

      dob: "2000-01-01",
    });

    this.log(soap);

    return {
      success: true,

      vendorReferenceId: randomUUID(),

      status: "SEARCH_COMPLETED",

      confidence: 95,

      message: "CKYC search successful",
    };
  }

  async checkStatus(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "COMPLETED",
    };
  }

  async fetchResult(id: string): Promise<VerificationResult> {
    return {
      success: true,

      vendorReferenceId: id,

      status: "SUCCESS",
    };
  }

  async handleCallback(payload: CallbackPayload): Promise<void> {
    this.log(JSON.stringify(payload));
  }

  async getHealthStatus(): Promise<HealthStatus> {
    return {
      healthy: true,

      latency: 120,

      message: "CKYC Healthy",
    };
  }

  async downloadCustomerRecord(xml: string) {
    const kin = this.parser.extractKIN(xml);

    const document = this.parser.extractDocument(xml);

    return {
      kin,

      document,
    };
  }
}
