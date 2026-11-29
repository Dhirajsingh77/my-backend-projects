# Express.js Static Files

## 1. express.static()

**What:** Built-in middleware that serves existing HTML, CSS, JavaScript, images and other files from a directory.

**Why:** Avoids creating a separate route for every asset.

**Syntax:** `app.use(express.static(directoryPath));`

**Example:**
```javascript
const express = require("express");
const path = require("path");
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.listen(5000);
```

`/` serves `public/index.html` if present; `/style.css` serves `public/style.css`. The directory name is not part of the URL by default.

**My mistakes:** Placed `public/` beside the project directory rather than beside `index.js`. The configured static path did not match the actual location.

## 2. res.sendFile()

**What:** Sends a specific file as an HTTP response.

**Why:** Serve a selected page through an explicit route.

**Syntax:** `res.sendFile(absolutePath);` (or provide a `root` option for relative paths).

**Example:**
```javascript
app.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "pages", "about.html"));
});
```

**My mistakes:** Initially placed `pages/` outside the project directory; corrected the folder structure before implementing the route.

## 3. __dirname and path.join()

**What:** `__dirname` is the absolute directory of the current CommonJS module; `path.join()` combines path segments.

**Why:** Resolve file locations independently of the terminal working directory.

**Syntax:** `path.join(__dirname, "folder", "file");`

**Example:**
```javascript
const path = require("path");
console.log(path.join(__dirname, "public", "index.html"));
```

**My mistakes:** Did not initially match the directory containing `index.js` to the location of `public/`.

## 4. Nodemon and npm scripts

**What:** Nodemon restarts the development server when monitored files change.

**Why:** Avoid manual restarts during development.

**Syntax:** `npm install -D nodemon`

**Example:**
```json
{
    "scripts": {
        "start": "node index.js",
        "dev": "nodemon index.js"
    }
}
```
Run `npm run dev` from the project directory.

**My mistakes:** Ran `npm run dev` from the repository root, which had no `package.json`, causing ENOENT. Use `pwd` and `ls` to check the working directory.
