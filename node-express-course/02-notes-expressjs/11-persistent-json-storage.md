# Persistent JSON Storage

## 1. Reading JSON
**What:** Read JSON text asynchronously and convert it into a JavaScript value.
**Why:** Data survives a server restart.
**Syntax:** `await fs.readFile(filePath, "utf8")`.
**Example:**
```js
const fs = require("fs/promises");
const path = require("path");
const p = path.join(__dirname, "../data/books.json");
async function getBooks() {
    const text = await fs.readFile(p, "utf8");
    return JSON.parse(text);
}
```
**My mistakes:** Forgot await before readFile and getBooks; attempted to use a Promise as an array. Declared the shared path inside getBooks, then tried to use it in saveBooks.

## 2. Writing JSON
**What:** Serialize an array and save it asynchronously.
**Why:** Persist changes before reporting success.
**Syntax:** `await fs.writeFile(p, JSON.stringify(books, null, 2))`.
**Example:**
```js
async function saveBooks(books) {
    await fs.writeFile(p, JSON.stringify(books, null, 2));
}
```
**My mistakes:** Used undeclared old instead of the books parameter; unnecessarily read the file inside saveBooks; forgot await before writeFile and saveBooks.

## 3. ID generation
**What:** Find the maximum existing numeric ID and increment once.
**Why:** Avoid collisions among current records, including after deletions.
**Syntax:** `let maxId = 0;`
**Example:**
```js
let maxId = 0;
for (const book of books) {
    if (book.id > maxId) maxId = book.id;
}
const id = maxId + 1;
```
**My mistakes:** Used i.id when i was a numeric index; incremented inside the maximum-finding loop.

## 4. Async controllers and errors
**What:** Await a storage utility in an async request handler and forward errors.
**Why:** Return data only after successful I/O and let centralized middleware handle failures.
**Syntax:** `const books = await getBooks();`
**Example:**
```js
async function listBooks(req, res, next) {
    try {
        res.json(await getBooks());
    } catch (err) {
        return next(err);
    }
}
```
**My mistakes:** Empty catch block in addBook; logged errors without propagating them from utilities. Let errors reject naturally or rethrow them.

Assume a pre-existing valid JSON array. File-based read-modify-write is suitable for sequential practice, not safe concurrent database writes.
