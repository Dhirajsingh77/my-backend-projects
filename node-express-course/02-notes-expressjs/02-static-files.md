# Express.js Static Files

## 1. Static Files

### What
Files delivered without dynamically generating their contents.

Examples:
- HTML
- CSS
- JavaScript
- Images
- Fonts

### Why
Allows the server to deliver website resources to clients.

### Syntax
```javascript
app.use(express.static(directory));
```

### Example
```javascript
app.use(express.static("public"));
```

### My mistakes
- Placed the public directory outside the project folder.

## 2. res.sendFile()

### What
Sends a specific file as an HTTP response.

### Why
Allows individual HTML pages or other files to be served.

### Syntax
```javascript
res.sendFile(absolutePath);
```

### Example
```javascript
const path = require("path");

app.get("/about", (req, res) => {
    res.sendFile(
        path.join(__dirname, "pages", "about.html")
    );
});
```

### My mistakes
- Initially had an incorrect project folder structure.

## 3. express.static()

### What
Built-in Express middleware that serves files from a directory.

### Why
Avoids creating individual routes for every static file.

### Syntax
```javascript
app.use(express.static(path.join(__dirname, "public")));
```

### Example

Project structure:

project/
├── index.js
└── public/
    ├── index.html
    ├── style.css
    └── script.js

```javascript
const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.listen(5000);
```

Available URLs:
- /            -> public/index.html
- /style.css   -> public/style.css
- /script.js   -> public/script.js

### My mistakes
- public was outside the directory containing index.js.
- Express searched for files in the wrong location.

## 4. __dirname and path.join()

### What
- __dirname: Absolute directory path of the current
  CommonJS module.
- path.join(): Combines path segments.

### Why
Constructs reliable filesystem paths regardless of
the current terminal directory.

### Syntax
```javascript
path.join(__dirname, "folder", "file");
```

### Example
```javascript
const path = require("path");

const p = path.join(__dirname, "public", "index.html");
console.log(p);
```

### My mistakes
- Did not initially account for the actual location of
  index.js when constructing the public directory path.

## 5. Running Express with Nodemon

### What
Nodemon automatically restarts the Node.js server
when monitored source files change.

### Why
Avoids manually restarting the server during development.

### Syntax
```bash
npm install -D nodemon
```

### Example

package.json:
```json
{
    "scripts": {
        "start": "node index.js",
        "dev": "nodemon index.js"
    }
}
```

```bash
npm run dev
```

### My mistakes
- Executed npm run dev from the repository root
  instead of the project directory.
- Received ENOENT because npm could not find package.json.