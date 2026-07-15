export interface AmlAlert {
  id: string;

  customerId: string;

  status: "OPEN" | "CLEARED" | "ESCALATED";

  justification?: string;
}

