import { z } from "zod";

export const VerificationSchema = z.object({
  customerId: z.string(),
  tier: z.string(),
  productType: z.string(),
});

