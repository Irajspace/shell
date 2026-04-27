const readline = require("readline");
const path = require("path");
const { spawn } = require("child_process");
const fs = require("fs").promises;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.setPrompt("$ ");
rl.prompt();

rl.on("line", async (answer) => {
  const allowed = ["type", "echo", "exit"];

  if (!answer.trim()) {
    rl.prompt();
    return;
  }

  const parts = answer.split(" ");
  const command = parts[0];
  const args = parts.slice(1);

  // ---------- TYPE ----------
  if (command === "type") {
    const text = args[0];

    if (allowed.includes(text)) {
      console.log(`${text} is a shell builtin`);
      rl.prompt();
      return;
    }

    const dirpaths = process.env.PATH.split(path.delimiter);
    let found = false;

    for (let dir of dirpaths) {
      const fullPath = path.join(dir, text);

      try {
        await fs.access(fullPath, fs.constants.X_OK);
        console.log(`${text} is ${fullPath}`);
        found = true;
        break;
      } catch (err) {}
    }

    if (!found) {
      console.log(`${text}: not found`);
    }

    rl.prompt();
  }

  // ---------- ECHO ----------
  else if (command === "echo") {
    console.log(args.join(" "));
    rl.prompt();
  }

  // ---------- EXIT ----------
  else if (command === "exit") {
    rl.close();
  }

  // ---------- EXTERNAL COMMAND ----------
  else {
    const dirpaths = process.env.PATH.split(path.delimiter);
    let found = false;

    for (let dir of dirpaths) {
      const fullPath = path.join(dir, command);

      try {
        await fs.access(fullPath, fs.constants.X_OK);

        const child = spawn(fullPath, [command, ...args], {
          stdio: "inherit",
        });

        found = true;

        child.on("exit", () => {
          rl.prompt();
        });

        break;
      } catch (err) {}
    }

    if (!found) {
      console.log(`${command}: command not found`);
      rl.prompt();
    }
  }
});

rl.on("close", () => {
  process.exit(0);
});