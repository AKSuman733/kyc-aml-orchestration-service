import { VendorConfig } from "./types";

export abstract class BaseVendorAdapter {
  constructor(protected readonly config: VendorConfig) {}

  protected log(message: string) {
    console.log(`[${this.constructor.name}] ${message}`);
  }
}
