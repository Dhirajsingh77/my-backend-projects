# Express Middleware

## 1. Middleware

**What:** A function that runs during the HTTP request-response cycle and receives `req`, `res` and `next`.

**Why:** Share logic such as logging, parsing and validation between routes.

**Syntax:** `app.use((req, res, next) => { /* work */ next(); });`

**Example:**
```javascript
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});
```

**My mistakes:** None recorded yet.

## 2. next()

**What:** Passes control to the next matching middleware or handler. `next()` does not itself send a response or end the current JavaScript function.

**Why:** Continue processing after shared logic finishes.

**Syntax:** `next();` or `return next();` if no subsequent statements should run in the current function.

**Example:**
```javascript
app.use((req, res, next) => {
    req.receivedAt = new Date().toISOString();
    next();
});
app.get('/api/info', (req, res) => {
    res.json({ receivedAt: req.receivedAt });
});
```

**My mistakes:** None recorded yet.

## 3. Middleware execution order

**What:** Express processes matching middleware and routes in registration order.

**Why:** Parsers must run before handlers that read parsed data; fallback handlers belong after routes.

**Syntax:** `app.use(middleware); app.get(path, handler);`

**Example:**
```javascript
app.use(express.json());
app.get('/api/info', (req, res) => res.json({ status: 'ok' }));
app.use((req, res) => res.status(404).json({ message: 'Page not found' }));
```

**My mistakes:** None recorded for middleware ordering yet.

## 4. Ending the request

**What:** Middleware can send a response instead of calling `next()`. If it does neither, the client normally waits until timeout or disconnection.

**Why:** Reject invalid requests or handle fallbacks without executing later handlers.

**Syntax:** `return res.status(400).json({ message: 'Invalid request' });`

**Example:**
```javascript
app.use((req, res, next) => {
    if (req.query.mode === 'invalid') {
        return res.status(400).json({ message: 'Invalid mode' });
    }
    next();
});
```

**My mistakes:** None recorded yet.
