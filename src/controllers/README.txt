PURPOSE: Controllers (Logic / Handlers)
---------------------------------------
This folder contains the "brain" of your application. Each file here corresponds to a resource and contains the business logic to handle specific requests.

WHEN TO USE:
- When you need to handle an incoming request (req) and determine what response (res) to send.
- When you need to validate input from a specific request (basic validation).
- When you need to call Models to fetch or save data.
- When you need to execute business logic (e.g., calculating a score, processing a payment).

SIMPLE EXAMPLE:
An `authController.js` file with a `login` function that checks email/password and returns a token.
