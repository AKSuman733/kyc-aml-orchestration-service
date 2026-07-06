import { ConfigurationLoader } from "../config/ConfigurationLoader";

import { VendorType } from "../config/VendorType";

import { DigilockerAdapter } from "../adapters/digilocker/DigilockerAdapter";

import { CkycAdapter } from "../adapters/ckyc/CkycAdapter";

import { AmlScreeningAdapter } from "../adapters/aml/AmlScreeningAdapter";

import { VideoKycAdapter } from "../adapters/videoKyc/VideoKycAdapter";
import { CircuitBreakerAdapter } from "../circuitBreaker/CircuitBreakerAdapter";
import { CircuitBreaker } from "../circuitBreaker/CircuitBreaker";

export class VendorAdapterFactory {
  private config;

  constructor() {
    this.config = ConfigurationLoader.load("config/vendors/vendors.yml");
  }
 

  create(type: VendorType) {
    switch (type) {
      case VendorType.DIGILOCKER:
        const adapter = new DigilockerAdapter(this.config);

        return new CircuitBreakerAdapter(
          adapter,
          new CircuitBreaker({
            failureThreshold: 3,
            recoveryTimeout: 10000,
            successThreshold: 2,
          }),
        );

      case VendorType.CKYC:
        return new CkycAdapter(this.config.vendors.ckyc);

      case VendorType.AML:
        return new AmlScreeningAdapter(this.config.vendors.aml);

      case VendorType.VIDEO:
        return new VideoKycAdapter(this.config.vendors.video);

      default:
        throw new Error("Unknown Vendor");
    }
  }
}
