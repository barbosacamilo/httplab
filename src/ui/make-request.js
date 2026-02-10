async function makeRequest(url, httpMethod, options = {}) {
  const body = options.body ?? null;

  validateUrl(url);
  validateHTTPMethod(httpMethod);

  const requestOptions = {
    method: httpMethod,
    headers: { "Content-Type": "application/json" },
  };

  if (httpMethod !== "GET" && httpMethod !== "HEAD") {
    body = validateBody(body);
    requestOptions.body = JSON.stringify(body);
  }

  // This can fail because of a non-existing url
  let response;
  try {
    response = await fetch(url, requestOptions);
  } catch (err) {
    console.error(err);
    throw new Error("Something went wrong during the request");
  }

  const jsonResponse = await response.json();
  return jsonResponse;
}
