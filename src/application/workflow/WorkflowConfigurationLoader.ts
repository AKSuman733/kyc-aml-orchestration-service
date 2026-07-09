import fs from "fs";
import yaml from "js-yaml";

import { WorkflowDefinition } from "./models/WorkflowDefinition";

export class WorkflowConfigurationLoader {
  static load(path: string): WorkflowDefinition {
    const file = fs.readFileSync(path, "utf8");

    const parsed = yaml.load(file) as {
      workflow: WorkflowDefinition;
    };

    return parsed.workflow;
  }
}
