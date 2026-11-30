# Express CRUD: PUT, PATCH and DELETE

## 1. PUT

**What:** Replace a resource representation at a specified URL.

**Why:** Submit a complete replacement of editable fields.

**Syntax:** `server.put('/stationery/:id', handler);`

**Example:**
```javascript
// In-memory example with JSON middleware and validated input
const item = { id: 1, name: 'Notebook', price: 100 };
const replacement = { id: item.id, name: 'Sketchbook', price: 150 };
```
Return 200 on successful replacement, 400 for invalid fields and 404 for an unknown ID in this API.

**My mistakes:** None recorded yet.

## 2. PATCH

**What:** Apply partial modifications to a resource.

**Why:** Change selected fields while preserving others.

**Syntax:** `server.patch('/stationery/:id', handler);`

**Example:**
```javascript
const item = { id: 1, name: 'Notebook', price: 100 };
const updated = { ...item, price: 150 };
```
Validate supplied fields and do not allow changes to the ID.

**My mistakes:** None recorded yet.

## 3. DELETE

**What:** Request removal of a resource at a URL.

**Why:** Remove an unwanted resource from an application collection.

**Syntax:** `server.delete('/stationery/:id', handler);`

**Example:**
```javascript
const stationery = [{ id: 1, name: 'Notebook' }, { id: 2, name: 'Pen' }];
const remaining = stationery.filter(item => item.id !== 2);
```
Return 200 with a confirmation or 204 without a body; use 404 for an unknown ID in this practice API.

**My mistakes:** None recorded yet.
