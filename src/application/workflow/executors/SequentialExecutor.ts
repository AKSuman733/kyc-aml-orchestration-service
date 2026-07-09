import { WorkflowStep } from "../models/WorkflowStep";

export class SequentialExecutor {

    async execute(

        steps: WorkflowStep[],

        runner: (step: WorkflowStep) => Promise<void>

    ) {

        for (const step of steps) {

            await runner(step);

        }

    }

}

