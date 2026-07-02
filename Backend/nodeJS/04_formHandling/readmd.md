## Express.js – Form Handling, Sessions, and Cookies (Beginner README)

### 1. What is **Express.js**

* A **Node.js framework**
* Used to build **backend/server-side applications**
* Handles **requests**, **responses**, **routes**, and **middleware**

**Keywords:** Node.js, server, framework, routes, middleware

---

### 2. What is **Form Handling**

Form handling means:

* Receiving data sent from **HTML forms**
* Processing that data on the **backend**
* Data can come from:

  * Plain HTML
  * React / Angular / Vue
  * Any frontend library or framework
  * Templating engines (EJS, Pug, Handlebars)

**Important point:**
👉 Backend logic stays the **same**, no matter which frontend sends the data.

**Keywords:** form data, backend processing, frontend-independent

---

### 3. How Forms Send Data

Forms send data using **HTTP methods**:

* **GET**

  * Data goes in URL
  * Used for search, filters
* **POST**

  * Data goes in request body
  * Used for login, signup, submit forms

**Keywords:** GET, POST, request body, URL

---

### 4. Handling Form Data in Express

Express reads form data using **middleware**:

* `express.urlencoded()` → for HTML form data
* `express.json()` → for JSON data (React, APIs)

These ensure:

* Data is correctly **parsed**
* Available inside `req.body`

**Keywords:** middleware, req.body, parsing

---

### 5. Sessions

A **session** stores user data on the **server**.

Used for:

* Login state
* User authentication
* Storing temporary user info

Example data stored:

* User ID
* Login status

**Keywords:** session, server-side storage, authentication

---

### 6. Cookies

A **cookie** is small data stored in the **browser**.

Used for:

* Remembering users
* Session identification
* Preferences (theme, language)

Types:

* Session cookies
* Persistent cookies

**Keywords:** cookies, browser storage, client-side

---

### 7. Sessions vs Cookies

| Feature   | Sessions    | Cookies               |
| --------- | ----------- | --------------------- |
| Stored in | Server      | Browser               |
| Security  | More secure | Less secure           |
| Data size | Larger      | Small                 |
| Use case  | Login, auth | Preferences, tracking |

---

### 8. Backend Responsibility (Important)

No matter what frontend is used:

* Backend must **validate data**
* Backend must **secure data**
* Backend must **handle logic**

Frontend only **sends data**
Backend **controls everything**

**Keywords:** validation, security, backend control

---

### 9. What You Should Learn First

1. Node.js basics
2. Express.js setup
3. Routing (`GET`, `POST`)
4. Middleware
5. Form handling
6. Sessions & cookies

---

### 10. Summary (One-Line)

**Express.js handles form data, manages user sessions and cookies, and ensures secure backend processing regardless of the frontend technology used.**
