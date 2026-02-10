function runTestsForValidateHTTPMethod() {
  {
    const message = "`null` HTTP method should throw an error"
    try {
      validateHTTPMethod(null);
      console.log(`Failed: ${message}`);
    } catch (err) {
      console.log(`Passed: ${message}`);
    }
  }

  {
    const message = "`undefined` HTTP method should throw an error"
    try {
      validateHTTPMethod(undefined);
      console.log(`Failed: ${message}`);
    } catch (err) {
      console.log(`Passed: ${message}`);
    }
  }

  {
    const message = "If HTTP method is not a string throw an error"
    try {
      validateHTTPMethod(1000);
      console.log(`Failed: ${message}`);
    } catch (err) {
      console.log(`Passed: ${message}`);
    }
  }

  {
    const message = "If HTTP method is invalid throw an error"
    try {
      validateHTTPMethod("METHOD");
      console.log(`Failed: ${message}`);
    } catch (err) {
      console.log(`Passed: ${message}`);
    }
  }

  {
    const message = "If HTTP method is valid return true"
    try {
      const validation = validateHTTPMethod("GET");
      if (validation === true) {
        console.log(`Passed: ${message}`);
      } else {
        console.log(`Failed: ${message}`);
      }
    } catch (err) {
      console.log(`Failed: ${message}`);
    }
  }
}

runTestsForValidateHTTPMethod();
