import { WorkflowStep } from "../models/WorkflowStep";

export class ParallelExecutor {

    async execute(

        steps: WorkflowStep[],

        runner: (step: WorkflowStep) => Promise<void>

    ) {

        await Promise.all(

            steps.map(step => runner(step))

        );

    }

}

