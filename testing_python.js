const { spawn } = require("child_process");

// Define the Python script path
const pythonScript = "gather_stat.py"; // Replace with the actual filename of your Python script

// Stock symbols to test
const stockSymbols = ["AAPL", "GOOG"];

// Spawn a child process to execute the Python script
const pythonProcess = spawn("python", [pythonScript, ...stockSymbols]);

// Handle stdout (script output)
pythonProcess.stdout.on("data", (data) => {
  console.log(`Output: ${data.toString()}`);
});

// Handle stderr (errors)
pythonProcess.stderr.on("data", (data) => {
  console.error(`Error: ${data.toString()}`);
});

// Handle process exit
pythonProcess.on("close", (code) => {
  console.log(`Python script exited with code ${code}`);
});
