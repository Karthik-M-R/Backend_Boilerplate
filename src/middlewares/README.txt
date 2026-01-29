PURPOSE: Middlewares (Interceptors)
-----------------------------------
This folder acts as the security guard or gatekeeper. Middleware functions run *before* your controller handles the request. They can stop the request or add information to it.

WHEN TO USE:
- Authentication: When you need to check if a user is logged in (verify JWT token) before letting them access a route.
- Validation: When you need to check if the data sent by the user is complete (e.g., email field is not missing).
- Logging: When you just want to log every request that comes in for debugging.

SIMPLE EXAMPLE:
An `authMiddleware.js` that checks for a token in the header. If no token, it sends an error "Unauthorized". If token is valid, it lets the request proceed to the Controller.
