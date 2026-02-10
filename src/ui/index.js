let httpMethod; // GET | POST | PUT | PATCH | DELETE;
let url; // http://localhost:30001/path
let body; // JSON

// HTTP method selection
const select__httpMethodElement = document.getElementById("select__http-method");
select__httpMethodElement.addEventListener("input", (e) => {
  httpMethod = e.target.value;
});

// URL input
const input__urlElement = document.getElementById("input__url");
input__urlElement.addEventListener("input", (e) => {
  url = e.target.value;
});

// Send button
const button__sendElement = document.getElementById("button__send");
button__sendElement.addEventListener("click", async (e) => {
  const response = await makeRequest(url, httpMethod, { body });
  textarea__responseElement.value = JSON.stringify(response);
  console.log(response);
});

// Request body
const textarea__bodyElement = document.getElementById("textarea__body");
textarea__bodyElement.addEventListener("input", (e) => {
  body = e.target.value;
});

// Response body
const textarea__responseElement = document.getElementById("textarea__response");
textarea__responseElement.addEventListener("input", (e) => {
  body = e.target.value;
});
