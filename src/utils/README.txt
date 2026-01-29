PURPOSE: Utils (Helpers)
------------------------
This folder contains reusable helper functions that don't fit into controllers or models. These are tools used *by* other parts of your app.

WHEN TO USE:
- When you have logic that is used in multiple places (Don't Repeat Yourself).
- When you need to generate a token (JWT).
- When you need to format dates or calculate prices.
- When you need to send emails.

SIMPLE EXAMPLE:
A `sendEmail.js` file with a function that takes an email address and a message, and handles the sending process.
