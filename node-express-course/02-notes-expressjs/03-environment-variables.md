# Environment Variables and API Testing

## 1. Environment variables

**What:** Configuration values available through `process.env` in Node.js.

**Why:** Keep configuration separate from application code, including ports, database URLs and secrets. Never commit real secrets.

**Syntax:** `process.env.PORT` (environment values are strings when defined).

**Example:**
```javascript
const port = Number(process.env.PORT ?? 5000);
app.listen(port, () => console.log(`Server running on ${port}`));
```

**My mistakes:** None recorded for this concept.

## 2. .env files

**What:** A text file containing environment variable assignments.

**Why:** Convenient local configuration. Node.js 24 supports loading it directly; no additional package is required.

**Syntax:** `node --env-file=.env index.js`

**Example:**
```dotenv
PORT=6000
APP_NAME=Student API
```
In JavaScript, read `process.env.APP_NAME`. In `.gitignore`, include `.env`, `.env.*`, and `!.env.example` (the example must contain placeholders only).

**My mistakes:** None recorded for loading environment variables.

## 3. API testing

**What:** Sending HTTP requests and inspecting status, headers and response body.

**Why:** Test the backend independently of a frontend.

**Syntax:** `curl -i URL` or select the HTTP method and URL in Postman and click Send.

**Example:**
```bash
curl -i http://localhost:6000/api/info
```

**My mistakes:** None recorded for API testing.
