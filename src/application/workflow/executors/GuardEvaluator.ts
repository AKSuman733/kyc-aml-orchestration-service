import { WorkflowContext } from "../models/WorkflowContext";

export class GuardEvaluator {
  evaluate(expression: string | undefined, context: WorkflowContext): boolean {
    if (!expression) return true;

    if (expression === "riskScore >= 60") return context.riskScore >= 60;

    if (expression === "riskScore < 60") return context.riskScore < 60;

    throw new Error(`Unknown guard: ${expression}`);
  }
}
