const allowedHTTPMethods = new Set([
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

function validateHTTPMethod(method) {
  if (method === null || method === undefined) {
    throw new Error("The HTTP method is required");
  }

  if (typeof method !== "string") {
    throw new Error("The HTTP method must be a string");
  }

  if (!allowedHTTPMethods.has(method)) {
    const options = [...allowedHTTPMethods].join(", ");
    throw new Error(`The HTTP method must be one these options: ${options}`);
  }

  return true;
}

function validateUrl(url) {
  if (url === null || url === undefined) {
    throw new Error("The URL is required");
  }

  if (typeof url !== "string") {
    throw new Error("The URL must be a string");
  }

  try {
    new URL(url);
  } catch (err) {
    throw new Error("The URL is invalid");
  }

  return true;
}

// TODO: Validate max length
function validateBody(body) {
  if (body === null || body === undefined) {
    return null;
  }

  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      throw new Error("Invalid body: must be a valid JSON");
    }
  }

  if (typeof body !== "object") {
    throw new Error("Invalid body: must be a valid JSON");
  }

  return body;
}
