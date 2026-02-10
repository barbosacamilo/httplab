import http from "node:http";
import fs from "node:fs";

async function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    })

    req.on("end", () => {
      resolve(body);
    })

    req.on("error", reject);
  });
}

// Read static files
const testEnvironmentFile = fs.readFileSync("tests/index.html");
const srcValidationsFile = fs.readFileSync("src/ui/validations.js");
const srcMakeRequestFile = fs.readFileSync("src/ui/make-request.js");
const makeRequestTestFile = fs.readFileSync("tests/make-request.js");
const validateHttpMethodTestFile = fs.readFileSync("tests/validate-http-method.js");

const server = http.createServer(async (req, res) => {
  const httpMethod = req.method;
  const path = req.url;

  // ===
  // Set global headers
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:3001");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  // ===

  // ===
  // Serve static files
  if (httpMethod === "GET" && path === "/") {
    res.end(testEnvironmentFile);
    return;
  }

  if (httpMethod === "GET" && path === "/src/ui/validations.js") {
    res.end(srcValidationsFile);
    return;
  }

  if (httpMethod === "GET" && path === "/src/ui/make-request.js") {
    res.end(srcMakeRequestFile);
    return;
  }

  if (httpMethod === "GET" && path === "/make-request.js") {
    res.end(makeRequestTestFile);
    return;
  }

  if (httpMethod === "GET" && path === "/validate-http-method.js") {
    res.end(validateHttpMethodTestFile);
    return;
  }
  // ===

  // ===
  // API test
  if (httpMethod === "POST" && path === "/tests/make-request-1") {
    const body = await readBody(req);
    const jsonBody = JSON.parse(body);
    const response = {
      ok: true,
      message: `User ${jsonBody.username} with password: ${jsonBody.password} logged in succesfully!`,
      data: jsonBody,
    };
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(response));
    return;
  }

  if (httpMethod === "GET" && path === "/tests/make-request-2") {
    const response = {
      ok: true,
      message: "This is a GET request!",
    };
    res.statusCode = 200;
    res.end(JSON.stringify(response));
    return;
  }

  res.end(JSON.stringify({ ok: false, message: "Test not found" }));
  // ===
});

const port = 3002;
const hostname = "localhost";
server.listen(port, () => {
  console.log(`Test server running on: http://${hostname}:${port}`);
});
