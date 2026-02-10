#!/usr/bin/env node

import { runServer } from "./server.js";

const args = process.argv.slice(2);

// TODO: Validate port
let port = 3001;
for (let i = 0; i < args.length; ++i) {
  if (args[i] === "--port") {
    port = args[i + 1];
  }
}

runServer(port);
