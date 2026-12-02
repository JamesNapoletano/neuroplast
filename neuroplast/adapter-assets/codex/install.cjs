const fs = require("node:fs");
const path = require("node:path");

const projectRoot = path.resolve(__dirname, "../../..");
const skills = [
  "neuroplast-bootstrap",
  "neuroplast-route-short-prompts",
  "neuroplast-execute-act"
];
const agents = ["neuroplast-planner", "neuroplast-orchestrator"];
const files = [
  ["AGENTS.md", "AGENTS.md"],
  ...skills.map((name) => [`skills/${name}/SKILL.md`, `.agents/skills/${name}/SKILL.md`]),
  ...agents.map((name) => [`agents/${name}.toml`, `.codex/agents/${name}.toml`])
];

function ensureProjectDirectory(relativeDirectory) {
  let directory = projectRoot;
  for (const name of relativeDirectory.split("/")) {
    if (name === ".") continue;
    directory = path.join(directory, name);
    try {
      fs.mkdirSync(directory);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
    }
    if (!fs.lstatSync(directory).isDirectory()) {
      throw new Error(`Expected a project directory at ${path.relative(projectRoot, directory)}`);
    }
  }
}

try {
  if (!fs.existsSync(path.join(projectRoot, "neuroplast", "manifest.yaml"))) {
    throw new Error("Run the installer from the adapter assets installed by Neuroplast init or sync.");
  }

  for (const [source, destination] of files) {
    ensureProjectDirectory(path.posix.dirname(destination));
    try {
      fs.copyFileSync(
        path.join(__dirname, source),
        path.join(projectRoot, destination),
        fs.constants.COPYFILE_EXCL
      );
      console.log(`Installed ${destination}`);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      console.log(`Kept existing ${destination}`);
    }
  }

  console.log("Open a new Codex session in this project. See neuroplast/adapters/codex.md for setup details.");
} catch (error) {
  console.error(`Neuroplast Codex setup failed: ${error.message}`);
  process.exitCode = 1;
}
