import { HashService } from "./HashService";

export class AnonymisationService {
  constructor(private readonly hashService = new HashService()) {}

  anonymise(customer: any) {
    return {
      ...customer,
      name: undefined,
      email: undefined,
      phone: undefined,
      aadhaar: undefined,
      pan: undefined,

      nameHash: this.hashService.hash(customer.name),
      emailHash: this.hashService.hash(customer.email),
      phoneHash: this.hashService.hash(customer.phone),
      aadhaarHash: this.hashService.hash(customer.aadhaar),
      panHash: this.hashService.hash(customer.pan),
    };
  }
}

