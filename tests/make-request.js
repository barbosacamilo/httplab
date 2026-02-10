async function runTestsForMakeRequest() {
  // Test #1 - Make a post request with body
  // Test #2 - Make a get request without body
  // Test #3 - Make some request with invalid url

  // URL, HTTP method and body validation is already handled in the function itself

  {
    const testMessage = "Make a post request with body";

    const url = "http://localhost:3002/tests/make-request-1";
    const httpMethod = "POST";
    const body = {
      username: "user1",
      password: "12345",
    };

    const expectResponse = {
      ok: true,
      message: `User ${body.username} with password: ${body.password} logged in succesfully!`,
      data: body,
    };

    const response = await makeRequest(url, httpMethod, { body });

    if (JSON.stringify(expectResponse) === JSON.stringify(response)) {
      console.log(`Passed: ${testMessage}`);
    } else {
      console.log(`Failed: ${testMessage}`);
    }
  }

  {
    const testMessage = "Make a get request without body";

    const url = "http://localhost:3002/tests/make-request-2";
    const httpMethod = "GET";

    const expectResponse = {
      ok: true,
      message: "This is a GET request!",
    };

    const response = await makeRequest(url, httpMethod);
    
    if (JSON.stringify(expectResponse) === JSON.stringify(response)) {
      console.log(`Passed: ${testMessage}`);
    } else {
      console.log(`Failed: ${testMessage}`);
    }
  }

  {
    const testMessage = "Make a get request with invalid url";

    const url = "http://localhost:3002/tests/make-request-3";
    const httpMethod = "GET";

    const expectResponse = { ok: false, message: "Test not found" };

    const response = await makeRequest(url, httpMethod);
    
    if (JSON.stringify(expectResponse) === JSON.stringify(response)) {
      console.log(`Passed: ${testMessage}`);
    } else {
      console.log(`Failed: ${testMessage}`);
    }
  }
}

runTestsForMakeRequest();
