# API Observations & Microservice Notes (Restful-Booker)

1. **Auth Failure Status Quirk (`POST /auth`)**: Invalid credentials return HTTP `200` with `{ "reason": "Bad credentials" }` instead of `401 Unauthorized`.
2. **Input Validation Gap (`POST /booking`)**: Partial/missing required payload triggers `500 Internal Server Error` instead of `400 Bad Request`.
3. **Auth Header Requirement (`PUT / PATCH / DELETE`)**: Missing or invalid `Cookie: token=<value>` returns `403 Forbidden`.
4. **Delete & Read Consistency**: After `DELETE /booking/:id` (`201`), subsequent `GET /booking/:id` returns `404 Not Found`.