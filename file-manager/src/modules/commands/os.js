import os from "node:os";

export default function osCommand(command) {
  try {
    switch (command) {
      case "--EOL": {
        console.log(`Default system End-Of-Line: ${JSON.stringify(os.EOL)}`);
        break;
      }
      case "--cpus": {
        const cpus = os.cpus();
        console.log(`Amount of CPUS: ${cpus.length}`);
        console.log("CPUS:");
        console.table(
          cpus.map((cpu) => {
            return { model: cpu.model.trim(), speed: (cpu.speed / 1000).toFixed(2) + " GHz" };
          })
        );
        break;
      }
      case "--homedir": {
        console.log(`Home directory: ${os.homedir()}`);
        break;
      }
      case "--username": {
        console.log(`Current system user name: ${os.userInfo().username}`);
        break;
      }
      case "--architecture": {
        console.log(`CPU architecture: ${os.arch()}`);
        break;
      }
      default: {
        throw new Error("Invalid input");
      }
    }
  } catch (err) {
    throw err.message === "Invalid input" ? err : new Error("Operation failed");
  }
}
