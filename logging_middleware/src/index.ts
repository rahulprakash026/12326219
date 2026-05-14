import { Log } from "./logger";

async function testLog() {
  const response = await Log(
    "backend",
    "error",
    "handler",
    "received string, expected bool"
  );

  console.log(response);
}

testLog();