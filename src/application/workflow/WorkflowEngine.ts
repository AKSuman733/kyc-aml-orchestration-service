import { randomUUID } from "crypto";

import { WorkflowConfigurationLoader } from "./WorkflowConfigurationLoader";

import { WorkflowRequest } from "./dto/WorkflowRequest";

import { WorkflowResult } from "./dto/WorkflowResult";

import { WorkflowContext } from "./models/WorkflowContext";

import { WorkflowDefinition } from "./models/WorkflowDefinition";

import { VendorAdapterFactory } from "../../infrastructure/factory/VendorAdapterFactory";

import { SequentialExecutor } from "./executors/SequentialExecutor";

import { ParallelExecutor } from "./executors/ParallelExecutor";

import { RetryExecutor } from "./executors/RetryExecutor";

import { GuardEvaluator } from "./executors/GuardEvaluator";

import { WorkflowStep } from "./models/WorkflowStep";

export class WorkflowEngine {
  private readonly sequential = new SequentialExecutor();

  private readonly parallel = new ParallelExecutor();

  private readonly retry = new RetryExecutor();

  private readonly guards = new GuardEvaluator();

  loadConfiguration(tier: string): WorkflowDefinition {
    return WorkflowConfigurationLoader.load(
      `config/workflows/${tier.toLowerCase()}-kyc.yml`,
    );
  }

  async executeWorkflow(request: WorkflowRequest): Promise<WorkflowResult> {
    const workflow = this.loadConfiguration(request.tier);

    const context: WorkflowContext = {
      workflowId: randomUUID(),

      customerId: request.customerId,

      tier: request.tier,

      riskScore: request.riskScore,

      completedSteps: new Set(),

      variables: {},
    };

    return Promise.race([
      this.runWorkflow(workflow, context),
      this.timeout(workflow.timeout),
    ]);
  }

  private async runWorkflow(
    workflow: WorkflowDefinition,
    context: WorkflowContext,
  ): Promise<WorkflowResult> {
    // Group by parallelGroup while keeping group order as first appearance.
    const groups = new Map<string, WorkflowStep[]>();
    const orderedGroupKeys: string[] = [];

    for (const step of workflow.steps) {
      const key = step.parallelGroup ?? "__sequential__";
      if (!groups.has(key)) {
        groups.set(key, []);
        orderedGroupKeys.push(key);
      }
      groups.get(key)!.push(step);
    }

    for (const groupKey of orderedGroupKeys) {
      const steps = groups.get(groupKey)!;
      if (groupKey === "__sequential__") {
        await this.sequential.execute(steps, async (s) => {
          await this.executeStep(s, context);
        });
        continue;
      }

      await this.parallel.execute(steps, async (s) => {
        await this.executeStep(s, context);
      });
    }

    return {
      success: true,

      workflowId: context.workflowId,

      completedSteps: [...context.completedSteps],
    };
  }

  private timeout(timeout: string) {
    const ms = Number(timeout);

    return new Promise<never>((_, reject) =>
      setTimeout(
        () => reject(new Error("Workflow Timeout")),
        Number.isFinite(ms) ? ms : 7200000,
      ),
    );
  }

  protected async executeStep(step: WorkflowStep, context: WorkflowContext) {
    // Guard
    if (!this.guards.evaluate(step.guard, context)) return;

    const factory = new VendorAdapterFactory();
    const adapter = factory.create(step.vendor as any);

    try {
      const result = await this.retry.execute(
        () =>
          adapter.initiateVerification({
            customerId: context.customerId,

            documentType: step.id,
          }),
        step.retry?.attempts ?? 1,
        Number(step.retry?.delay ?? 1000),
      );

      this.handleStepResult(step, result, context);
    } catch (error) {
      this.handleStepFailure(step, error, context);
    }
  }

  protected handleStepResult(
    step: WorkflowStep,

    result: any,

    context: WorkflowContext,
  ) {
    context.completedSteps.add(step.id);

    context.variables[step.id] = result;
  }

  protected handleStepFailure(
    step: WorkflowStep,

    error: any,

    context: WorkflowContext,
  ) {
    throw new Error(`Workflow failed at ${step.id}: ${error}`);
  }
}
