PURPOSE: Routes (API Endpoints)
-----------------------------
This folder handles the "traffic control" of your application. It defines the URLs (endpoints) that your users can visit or request.

WHEN TO USE:
- When you need to define a new API endpoint (e.g., GET /api/users, POST /api/login).
- When you need to link a URL to a specific Controller function.
- When you need to apply Middleware to a specific route (e.g., ensure user is logged in for /api/dashboard).

SIMPLE EXAMPLE:
An `authRoutes.js` file that says explicitly: "When a POST request comes to /login, run the authController.login function".
