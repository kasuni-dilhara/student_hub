# Postman

Import `Student Hub API.postman_collection.json` into Postman.

Set these variables:

- `baseUrl`: `http://localhost:5000`
- `token`: the JWT returned by `POST /api/auth/login`

Suggested flow:

1. Run `Register`
2. Run `Login`
3. Copy the `token` from the response into the `token` variable
4. Run the protected requests under Tasks, Assignments, Notes, Timetable, and GPA
