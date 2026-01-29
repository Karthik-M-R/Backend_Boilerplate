PURPOSE: Models (Database Schema)
---------------------------------
This folder defines the structure of your data. It acts as the blueprint for what your data looks like in the database.

WHEN TO USE:
- When you need to define a new data entity (e.g., User, Product, Order).
- When you need to define the fields (columns) and their types (String, Number, Date).
- When you need to enforce data validation rules at the database level (e.g., email is required).

SIMPLE EXAMPLE:
A `User.js` file defining that a user has a `username` (String) and `email` (String, unique).
