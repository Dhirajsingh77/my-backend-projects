# Express.js Basics

## 1. Express.js

### What it is
- A lightweight web framework built on top of Node.js.
- Used to build web servers and REST APIs.

### Why we need it
- Simplifies routing, middleware, and request/response handling.
- Reduces boilerplate compared to the native HTTP module.

### Basic Syntax
```bash
npm install express@5
```

### Example
```javascript
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

### My Mistakes
- None recorded yet.

## 2. Routing

### What it is
- Defines how the server responds to a specific HTTP method and URL.

### Why we need it
- To handle different client requests independently.

### Basic Syntax
```javascript
app.method(path, (req, res) => {});
```

- `app.get()` → Retrieve data.
- `app.post()` → Create data.
- `app.put()` → Replace data.
- `app.patch()` → Partially update data.
- `app.delete()` → Delete data.

### Example
```javascript
app.get("/about", (req, res) => {
    res.send("About Page");
});
```

### My Mistakes
- Used `/info/api` instead of the required `/api/info`.
- Called `app.get()` without a route path when trying to register a 404 handler.

## 3. Request Object (req)

### What it is
- Represents the incoming HTTP request.

### Why we need it
- To access data sent by the client.

### Basic Syntax
```javascript
req.params   // Route parameters
req.query    // Query parameters
req.body     // Request body
req.headers  // Request headers
req.method   // HTTP method
req.url      // Request URL
```

### Example
```javascript
app.get("/users", (req, res) => {
    console.log(req.method);
    res.send("Users");
});
```

### My Mistakes
- None recorded yet.

## 4. Response Object (res)

### What it is
- Represents the HTTP response sent to the client.

### Why we need it
- To return data, HTML, files, or status codes.

### Basic Syntax
```javascript
res.send(data);
res.json(object);
res.status(code);
res.sendFile(absolutePath);
res.redirect(url);
res.end();
```

### Example
```javascript
app.get("/user", (req, res) => {
    res.status(200).json({ name: "John" });
});
```

### My Mistakes
- Used `res.send(JSON.stringify(products))` instead of `res.json(products)`; the string response defaults to HTML.
- Used an incorrect closing HTML heading tag (`<h1>` instead of `</h1>`).
- In a native Node.js API, called `res.end()` twice for one request. Send only one completed response.

## 5. Route Parameters

### What it is
- Dynamic values defined inside a URL path.

### Why we need it
- To identify a specific resource using its ID or name.

### Basic Syntax
```javascript
app.get("/users/:id", (req, res) => {
    const id = req.params.id;
});
```

### Example
```javascript
// GET /users/101

app.get("/users/:id", (req, res) => {
    res.send(req.params.id);
});

// Output: 101
```

### My Mistakes
- None recorded yet.

## 6. Query Parameters

### What it is
- Optional key-value pairs passed after `?` in a URL.

### Why we need it
- Used for searching, filtering, sorting and pagination.

### Basic Syntax
```javascript
req.query.key;
```

### Example
```javascript
// GET /products?category=mobile&limit=5

app.get("/products", (req, res) => {
    res.json(req.query);
});

// Output:
// { category: "mobile", limit: "5" }
```

### My Mistakes
- None recorded yet.

## 7. Request Body

### What it is
- Data sent by the client inside an HTTP request body.

### Why we need it
- To receive data for creating or updating resources.

### Basic Syntax
```javascript
app.use(express.json());

req.body;
```

### Example
```javascript
app.use(express.json());

app.post("/users", (req, res) => {
    const { name } = req.body;

    res.status(201).json({ name });
});
```

### My Mistakes
- None recorded yet.

## 8. Middleware

### What it is
- A function executed during the request-response cycle.
- Can access `req`, `res`, and `next`.

### Why we need it
- Logging, authentication, validation, parsing and error handling.

### Basic Syntax
```javascript
app.use((req, res, next) => {
    // Perform operation
    next();
});
```

### Example
```javascript
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});
```

- `next()` passes control to the next middleware or route.
- Middleware executes in registration order.

### My Mistakes
- None recorded yet.

## 9. Serving Static Files

### What it is
- Serving files directly from a directory.

### Why we need it
- To serve HTML, CSS, JavaScript, images and other assets.

### Basic Syntax
```javascript
app.use(express.static(directoryPath));
```

### Example
```javascript
const path = require("path");

app.use(express.static(path.join(__dirname, "public")));
```

- Files inside `public` become accessible through their URLs.

### My Mistakes
- Initially put `public/` outside the folder containing `index.js`, so the resolved static path was incorrect. See [static files notes](02-static-files.md).

## 10. HTTP Status Codes

### What it is
- Numeric codes representing the result of an HTTP request.

### Why we need it
- To communicate success, failure or errors to the client.

### Basic Syntax
```javascript
res.status(code).json(data);
```

### Example
```javascript
app.get("/user", (req, res) => {
    res.status(404).json({ message: "User not found" });
});
```

- `200` → OK
- `201` → Created
- `204` → No Content
- `400` → Bad Request
- `401` → Unauthorized
- `403` → Forbidden
- `404` → Not Found
- `409` → Conflict
- `500` → Internal Server Error

### My Mistakes
- Omitted the 404 status code in the static website fallback.

## 11. Express Router

### What it is
- A modular routing system provided by Express.

### Why we need it
- To separate routes into different files and maintain clean code.

### Basic Syntax
```javascript
const router = express.Router();

router.get("/", handler);

app.use("/prefix", router);
```

### Example
```javascript
// routes/users.js
const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.send("All users");
});

module.exports = router;

// app.js
const userRoutes = require("./routes/users");

app.use("/users", userRoutes);
```

### My Mistakes
- None recorded yet.

## 12. Error Handling

### What it is
- Middleware that handles errors during request processing.

### Why we need it
- To return consistent error responses instead of crashing the server.

### Basic Syntax
```javascript
app.use((err, req, res, next) => {
    // Handle error
});
```

### Example
```javascript
app.get("/test", (req, res, next) => {
    next(new Error("Something went wrong"));
});

app.use((err, req, res, next) => {
    res.status(500).json({
        message: "Internal Server Error"
    });
});
```

- Error-handling middleware takes four parameters.
- Register it after routes and regular middleware.

### My Mistakes
- None recorded yet.

## 13. Handling Unknown Routes (404)

### What it is
- A fallback middleware for requests that match no route.

### Why we need it
- To return a proper response for invalid endpoints.

### Basic Syntax
```javascript
app.use((req, res) => {
    res.status(404).send("Not Found");
});
```

### Example
```javascript
app.get("/", (req, res) => {
    res.send("Home Page");
});

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});
```

- Register the 404 middleware after all valid routes.

### My Mistakes
- Used `app.get()` without a route path instead of `app.use()` for unmatched requests.
- Used `app.get("err", ...)` instead of a catch-all fallback and omitted the 404 status.
