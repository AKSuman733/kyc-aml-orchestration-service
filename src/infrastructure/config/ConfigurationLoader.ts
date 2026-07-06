import fs from "fs";

import yaml from "js-yaml";

export class ConfigurationLoader {
  static load(path: string) {
    const file = fs.readFileSync(
      path,

      "utf8",
    );

    return yaml.load(file) as any;
  }
}
