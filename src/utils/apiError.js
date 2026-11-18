// Turns any Axios/network error into a safe, human-readable message —
// never leak raw Axios text ("timeout of 10000ms exceeded", "Request failed
// with status code 400") or backend stack traces to the UI.
export function getErrorMessage(error) {
  // The backend always sends { message } on error responses (responseHandler.js).
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // Joi validation errors come back as { error: "..." } (see validate.js), not { message }.
  if (error?.response?.data?.error) {
    return error.response.data.error;
  }

  if (error?.code === 'ECONNABORTED') {
    return 'The server is taking too long to respond. Please try again.';
  }

  if (error?.response) {
    return 'Something went wrong. Please try again.';
  }

  return 'Network error — please check your connection and try again.';
}
