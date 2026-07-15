import { RiskService } from "../risk/RiskService";
import { RiskFactor } from "../../domain/risk/RiskFactor";
import { ReverificationEvaluator } from "../../domain/reverification/ReverificationEvaluator";
import { ReverificationService } from "./ReverificationService";
import { ReverificationTrigger } from "../../domain/reverification/ReverificationTrigger";

export class RiskCascadeService {
  constructor(
    private readonly evaluator: ReverificationEvaluator,
    private readonly service: ReverificationService,
    private readonly riskService: RiskService,
  ) {}

  async process(
    customerId: string,
    trigger: ReverificationTrigger,
    factors: RiskFactor,
  ) {
    const decision = this.evaluator.evaluate(trigger);

    if (!decision.required) {
      return undefined;
    }

    const workflow = await this.service.trigger(customerId, decision.reason);

    return this.riskService.recalculate(workflow.id, factors);
  }
}

