# REST API Conventions

## 1. Resource-oriented URLs
**What:** REST is an architectural style; HTTP APIs commonly expose resources through URLs and HTTP methods.
**Why:** Consistent, predictable endpoints.
**Syntax:** `METHOD /api/resources/:id`
**Example:** `GET /api/books/3`, not `GET /api/getBook/3`.
**My mistakes:** None recorded for endpoint naming.

## 2. HTTP methods
**What:** GET retrieves, POST commonly creates, PUT replaces, PATCH partially updates, DELETE removes a resource.
**Why:** Communicate request semantics consistently.
**Syntax:** `router.METHOD(path, handler)`
**Example:** `router.delete("/:id", deleteBook)`.
**My mistakes:** None recorded for method selection in the persistent API.

## 3. Status codes and responses
**What:** HTTP status codes communicate outcomes independently of the JSON response body.
**Why:** Clients can distinguish success, invalid input, missing resources and server failures.
**Syntax:** `res.status(code).json(data)`
**Example:** `res.status(201).json(book)`.
- 200: successful request with a response
- 201: resource created
- 204: success with no response body
- 400: invalid client input
- 401: missing or invalid authentication
- 403: forbidden access
- 404: resource not found
- 409: conflict with resource state
- 500: unexpected server failure

**My mistakes:** Used 404 for invalid input; confused 400, 404 and 500 during recall; returned the full array instead of the created book; initially returned 200 instead of 201 for creation.

## 4. Safe and idempotent methods
**What:** Safe methods do not request a state change. Idempotent methods have the same intended server-side effect when repeated as when performed once.
**Why:** Helps clients reason about repeated requests.
**Syntax:** GET is safe and idempotent; PUT and DELETE are idempotent; POST and PATCH are not guaranteed idempotent.
**Example:** Repeating DELETE /api/books/3 leaves the book absent, even if the second request returns 404.
**My mistakes:** None recorded yet.

## 5. Error response conventions
**What:** Use a consistent response structure and avoid exposing internal error details.
**Why:** Make error responses predictable and protect internal implementation information.
**Syntax:** `res.status(status).json({ msg })`
**Example:**
```js
const msg = status >= 500
    ? "Internal server error"
    : err.message;
res.status(status).json({ msg });
```
**My mistakes:** Repeatedly reversed the ternary branches and exposed internal messages for status 500. Remember: true selects the first branch. Log internal errors on the server.
