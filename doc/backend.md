# Introduction to Backend Development

## 1. What Is Backend Development?

When you visit a website, create an account, log in, purchase a product, or submit a form, there is usually a lot happening behind the scenes.

For example, imagine visiting an e-commerce website.

You can:
- View available products.
- Create an account.
- Log in.
- Add products to your cart.
- Place an order.
- View your order history.

The part of the application you interact with directly is called the **Frontend**.

However, where does your account information go when you register? How does the application remember your password? How does it retrieve products from a database? How does it process your order?

These operations are handled by the **Backend**.

Backend development is the process of building and maintaining the server-side part of an application. It involves handling application logic, processing requests, managing data, implementing security, and communicating with other systems.

In simple terms:

- **Frontend:** What the user sees and interacts with.
- **Backend:** What happens behind the scenes to make the application work.
- **Database:** Where application data is stored and retrieved.

### A Simple Analogy

Think of a restaurant.

- The dining area is the frontend. Customers interact with the restaurant there.
- The kitchen is the backend. Meals are prepared and orders are processed there.
- The store room is the database. Ingredients and supplies are kept there.

A customer does not need to know what happens inside the kitchen. They simply place an order and receive their food.

In the same way, a user interacts with the frontend while the backend handles the operations required to fulfil their requests.

---

## 2. What Does a Backend Developer Do?

A backend developer builds and maintains the systems that power an application behind the scenes.

Some of their responsibilities include:

1. **Building APIs:** Creating endpoints through which the frontend or other applications can communicate with the backend.
2. **Managing databases:** Storing, retrieving, updating, and deleting application data.
3. **Implementing business logic:** Writing the rules that determine how an application behaves.
4. **Authentication:** Verifying the identity of users.
5. **Authorization:** Determining what an authenticated user is allowed to do.
6. **Data validation:** Ensuring that incoming information is correct and meets application requirements.
7. **Security:** Protecting user information and preventing unauthorized access.
8. **Error handling:** Managing unexpected situations and returning meaningful responses.
9. **Integrating external services:** Connecting applications to payment gateways, email services, maps, and other third-party systems.

For example, when building a banking application, a backend developer may implement:
- Account creation.
- Login and authentication.
- Account balance retrieval.
- Money transfers.
- Transaction history.
- Transfer validation.
- Transaction records.

The backend developer is responsible for ensuring that the underlying operations work correctly and securely.

---

## 3. What Is a Server?

A server is a computer or software system that receives requests from clients and provides responses.

A client could be:
- A web browser.
- A mobile application.
- A desktop application.
- Another server.

For example, when you open a website, your browser sends a request to a server asking for the website's resources.

The server processes the request and sends back a response.

A backend application can run on a server and listen for incoming requests.

**Important distinction:**

- A server is the system that receives and responds to requests.
- Backend application code contains the instructions used to process those requests.

When we use Node.js and Express.js, we will build a backend application that can run on a server and respond to incoming requests.

---

## 4. What Is an API?

API stands for **Application Programming Interface**.

An API is a defined way for different software applications or systems to communicate with each other.

Imagine that you are building an e-commerce website.

Your frontend needs to retrieve products from your backend. However, the frontend should not directly access the backend's database.

Instead, the frontend sends a request to an API.

The backend receives that request, performs the required operation, and sends a response.

For example:

The frontend wants to retrieve all available products.

It sends a request to:

`GET /api/products`

The backend retrieves the products and returns them.

The frontend can then display the products to the user.

### How an API Works

1. A client sends a request.
2. The server receives the request.
3. The backend processes the request.
4. The backend communicates with the database if necessary.
5. The backend sends a response.
6. The client uses the response.

An API acts as an interface between the client and the backend system.

### What Is a REST API?

REST stands for **Representational State Transfer**.

REST is an architectural style used to design APIs. It provides conventions for how clients interact with resources through HTTP.

For example, in an e-commerce application, products are resources.

You might have these endpoints:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Get all products |
| GET | `/api/products/10` | Get a specific product |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/10` | Replace a product |
| PATCH | `/api/products/10` | Update part of a product |
| DELETE | `/api/products/10` | Delete a product |

These endpoints represent different operations that can be performed on the product resource.

---

## 5. Understanding HTTP Methods

HTTP stands for **Hypertext Transfer Protocol**.

It is a communication protocol that defines how clients and servers exchange information.

When interacting with an API, we use HTTP methods to communicate the type of operation we want to perform.

The most commonly used methods are:

### GET

Used to retrieve data from the server.

Example:

`GET /api/users`

Meaning: Get all users.

### POST

Used to submit data to the server, commonly to create a new resource.

Example:

`POST /api/users`

Meaning: Create a new user.

### PUT

Used to replace an existing resource with new data.

Example:

`PUT /api/users/5`

Meaning: Replace the information for user 5.

### PATCH

Used to update part of an existing resource.

Example:

`PATCH /api/users/5`

Meaning: Update selected information for user 5.

### DELETE

Used to delete a resource.

Example:

`DELETE /api/users/5`

Meaning: Delete user 5.

**Remember:**

- GET = Read
- POST = Create
- PUT = Replace
- PATCH = Partially update
- DELETE = Delete

These operations are commonly described as CRUD.

CRUD stands for:

- Create
- Read
- Update
- Delete

---

## 6. Understanding HTTP Status Codes

When a server responds to a request, it also sends a status code.

A status code tells the client whether the request was successful, whether there was an error, or whether additional action is required.

Status codes are grouped into five major categories.

| Category | Meaning |
|---|---|
| 1xx | Informational responses |
| 2xx | Successful responses |
| 3xx | Redirection |
| 4xx | Client errors |
| 5xx | Server errors |

### Common Status Codes You Should Know

#### 2xx — Successful Responses

| Status Code | Meaning | Example |
|---|---|---|
| 200 | OK | Request completed successfully |
| 201 | Created | A new user was created |
| 202 | Accepted | Request accepted for processing |
| 204 | No Content | Request succeeded, but there is no response body |

#### 3xx — Redirection

| Status Code | Meaning |
|---|---|
| 301 | Moved Permanently |
| 302 | Found (temporary redirect) |
| 304 | Not Modified |

#### 4xx — Client Errors

These usually indicate that something is wrong with the request or the client's access.

| Status Code | Meaning | Example |
|---|---|---|
| 400 | Bad Request | Required information is missing or invalid |
| 401 | Unauthorized | Authentication is required or credentials are invalid |
| 403 | Forbidden | User does not have permission |
| 404 | Not Found | Requested resource does not exist |
| 405 | Method Not Allowed | HTTP method is not supported for the resource |
| 409 | Conflict | Resource conflicts with existing data |
| 422 | Unprocessable Content | Request data cannot be processed |
| 429 | Too Many Requests | Client has exceeded a request limit |

#### 5xx — Server Errors

These indicate that the server failed to fulfil a valid request.

| Status Code | Meaning | Example |
|---|---|---|
| 500 | Internal Server Error | Unexpected error occurred in the backend |
| 501 | Not Implemented | Server does not support the requested functionality |
| 502 | Bad Gateway | An upstream server returned an invalid response |
| 503 | Service Unavailable | Server is temporarily unavailable |
| 504 | Gateway Timeout | An upstream server took too long to respond |

**A useful distinction:**

- 401: You need valid authentication.
- 403: The server knows who you are, but you are not allowed to perform that action.
- 404: The requested resource could not be found.
- 500: Something unexpected went wrong on the server.

---

## 7. Understanding the Main Parts of a Backend Application

As backend applications become larger, putting all the code in one file becomes difficult to maintain.

Developers therefore divide their applications into different parts. Each part has a specific responsibility.

Some common backend components include:

### 7.1 Routes

A route defines the URL and HTTP method through which a client can access a particular operation.

For example:

- `GET /api/users`
- `POST /api/users`
- `GET /api/products`
- `DELETE /api/products/10`

Routes determine which part of the application should handle an incoming request.

Think of routes as the entry points into your backend application.

### 7.2 Controllers

A controller handles incoming requests and sends responses to the client.

It receives information from the request, coordinates the operation, and determines what response should be returned.

For example, when a client requests all users, the user controller handles that request and returns the users.

A controller commonly handles:
- Reading request parameters and body data.
- Calling the appropriate service.
- Sending responses.
- Returning appropriate status codes.
- Passing errors to error-handling middleware.

**Think of a controller as the person coordinating a customer's request.**

### 7.3 Services

A service contains the application's business logic.

Business logic refers to the rules and operations that determine how an application works.

For example, imagine a banking application.

When a customer transfers money, the system must:
- Check whether the sender has enough money.
- Ensure the transfer amount is valid.
- Calculate the new balances.
- Record the transaction.

These operations are examples of business logic.

They can be implemented inside a transfer service.

Services help keep business logic separate from HTTP request and response handling.

### 7.4 Models

A model represents the structure and operations associated with a particular type of data.

For example, a User model may describe the information stored for each user:

- Name
- Email
- Password
- Role
- Account status

When working with a database library or Object-Relational Mapper (ORM), models may also define how the application interacts with database records.

We will explore models further when we introduce database integration.

### 7.5 Middleware

Middleware is a function that runs during the request-response process.

It can inspect a request, modify it, perform checks, or decide whether the request should continue.

Common uses include:

- Checking whether a user is authenticated.
- Checking user permissions.
- Validating incoming data.
- Logging requests.
- Handling errors.

For example, imagine an endpoint that allows only logged-in users to access their account details.

Before the request reaches the controller, authentication middleware can check whether the user has a valid login token.

If the token is invalid, the middleware can reject the request.

If it is valid, the request can continue.

### 7.6 Database

A database is where an application stores and retrieves its data.

For example, an e-commerce application may have information about:

- Users
- Products
- Orders
- Payments
- Transactions

The backend communicates with the database to perform CRUD operations.

Common database systems include:

- MongoDB
- PostgreSQL
- MySQL
- SQLite

We will later connect our Express application to a database.

### 7.7 Utilities (Helpers)

Utilities are reusable functions that perform common tasks.

For example:
- Formatting dates.
- Generating random reference numbers.
- Calculating totals.
- Formatting currency.
- Generating tokens.

Instead of writing the same logic repeatedly, developers create reusable utility functions.

---

## 8. How These Components Work Together

Let's use a practical example.

Imagine a user wants to register on an application.

The frontend collects:
- Full name
- Email
- Password

It sends a POST request to:

`POST /api/users/register`

Here is what happens:

**Step 1: Route**

The route receives the request and directs it to the registration controller.

**Step 2: Middleware**

Middleware may validate the incoming data or perform other checks before the controller runs.

**Step 3: Controller**

The controller reads the user's information from the request body and calls the registration service.

**Step 4: Service**

The service performs the business logic:
- Checks whether the email is already registered.
- Hashes the password.
- Creates the new user.

**Step 5: Model / Database**

The model or database access layer is used to save the user's information in the database.

**Step 6: Controller Response**

The controller sends a response to the frontend, together with an appropriate HTTP status code.

For example:

Status code: `201 Created`

Response:

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

Notice that the password is not returned to the client.

### Visualizing the Request Flow

```text
                FRONTEND
                    |
                    |
              HTTP REQUEST
                    |
                    v
                  ROUTE
                    |
                    v
                MIDDLEWARE
                    |
                    v
                CONTROLLER
                    |
                    v
                 SERVICE
                    |
                    v
              MODEL / DATABASE
                    |
                    v
                 SERVICE
                    |
                    v
                CONTROLLER
                    |
                    v
              HTTP RESPONSE
                    |
                    v
                 FRONTEND
```

This is a simplified example of a common backend architecture. The exact structure may differ between projects.

---

## 9. Understanding the Parts of an HTTP Request

When a client sends a request to a backend, the request contains different pieces of information.

Let's examine a typical request.

### 9.1 URL

The URL identifies the resource or endpoint the client wants to access.

Example:

`https://example.com/api/users/10`

### 9.2 HTTP Method

This tells the server what operation the client wants to perform.

Example:

`GET`

### 9.3 Headers

Headers provide additional information about the request.

For example:

- Content-Type
- Authorization
- Accept

An authorization header may contain an authentication token.

Example:

```text
Authorization: Bearer your_access_token
```

### 9.4 Request Body

The request body contains data sent to the server.

It is commonly used with POST, PUT, and PATCH requests.

Example:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### 9.5 Route Parameters

Route parameters are values included directly in the URL.

Example:

`GET /api/users/10`

Here, `10` is the user ID.

### 9.6 Query Parameters

Query parameters are additional values passed in the URL, usually for filtering, searching, sorting, or pagination.

Example:

`GET /api/products?category=phones&page=2`

Here:
- `category=phones` filters products by category.
- `page=2` requests the second page.

### Summary

| Request Part | Purpose |
|---|---|
| URL | Identifies the endpoint |
| Method | Defines the operation |
| Headers | Provides additional request information |
| Body | Carries submitted data |
| Route parameters | Identify a specific resource |
| Query parameters | Filter or customize results |

---

## 10. Authentication and Authorization

These are two important concepts in backend development.

Although they are related, they mean different things.

### Authentication

Authentication is the process of verifying the identity of a user.

In simple terms:

**Who are you?**

For example, when a user logs in using an email and password, the backend checks whether those credentials are valid.

If they are valid, the application can establish an authenticated session or issue an authentication token.

### Authorization

Authorization determines what an authenticated user is allowed to do.

In simple terms:

**What are you allowed to do?**

Imagine an application with three roles:
- Admin
- Staff
- Customer

An admin may be allowed to create, update, and delete products.

A staff member may be allowed to update product information.

A customer may only be allowed to view products and place orders.

Even if all three users successfully log in, they do not necessarily have the same permissions.

That is authorization.

### Password Hashing

Passwords should not be stored as plain text in a database.

Instead, backend developers use password-hashing algorithms such as bcrypt or Argon2.

Hashing transforms a password into a stored representation that is designed to be computationally difficult to reverse.

When a user logs in, the application compares the submitted password against the stored hash using the hashing library.

---

## 11. Data Validation

Data validation is the process of checking whether information submitted to the backend meets the application's requirements.

Never assume that information coming from the frontend is correct.

For example, imagine a registration form requires:

- Name: Required.
- Email: Must be a valid email format.
- Password: Must contain at least 8 characters.
- Age: Must be 18 or older.

A user could bypass the frontend and send a request directly to the backend.

That is why validation must also happen on the server.

The backend should inspect incoming information before processing or saving it.

For example:

```json
{
  "name": "",
  "email": "invalid-email",
  "password": "123"
}
```

This information should be rejected because it does not meet the application's requirements.

---

## 12. Error Handling

Not every request will succeed.

A user may provide invalid information, request something that does not exist, or encounter a problem while the server is processing a request.

Error handling is how a backend application detects, manages, and responds to these situations.

For example:

If a user tries to log in with an incorrect password, the backend should return an appropriate error response.

If a database operation fails unexpectedly, the backend should handle the error rather than allowing the application to crash unnecessarily.

Good error handling makes applications more reliable and easier to debug.

---

## 13. Environment Variables

Applications often require configuration values that should not be hardcoded directly into the source code.

Examples include:
- Database connection strings.
- API keys.
- Authentication secrets.
- Email service credentials.
- Application configuration.

These values are commonly stored in environment variables.

For local development, developers often use a `.env` file.

Example:

```env
PORT=5000
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

Environment variables help separate application configuration from application code.

**Important:** Never commit real secrets, passwords, or private API keys to a public GitHub repository.

---

## 14. What Is Node.js?

Node.js is a JavaScript runtime environment that allows us to execute JavaScript outside the browser.

Before Node.js, JavaScript was primarily associated with running inside web browsers.

With Node.js, developers can use JavaScript to build:
- Backend applications.
- APIs.
- Command-line tools.
- Real-time applications.
- Automation tools.

Node.js provides the runtime environment for our backend JavaScript code.

## 15. What Is Express.js?

Express.js is a lightweight web framework built for Node.js.

It provides tools that make it easier to build web servers and APIs.

With Express, we can:
- Create routes.
- Handle HTTP requests.
- Send HTTP responses.
- Use middleware.
- Organize backend application logic.

Without a framework, we can still build a server using Node.js's built-in HTTP module, but Express provides a more convenient way to structure common web application functionality.

**Our learning direction:**

1. JavaScript fundamentals.
2. Node.js introduction.
3. Setting up an Express.js application.
4. Creating our first server.
5. Understanding routes and HTTP methods.
6. Working with request parameters, query parameters, and request bodies.
7. Building controllers and services.
8. Handling errors and validating data.
9. Connecting to a database.
10. Building a complete backend application.

---

## 16. What We Are Going to Build

As we begin backend development, we will move from writing JavaScript programs that run independently to building applications that communicate with clients and manage real data.

We will learn how to:

- Build an Express.js server.
- Create REST APIs.
- Organize code into routes, controllers, and services.
- Receive and validate user input.
- Return appropriate HTTP responses and status codes.
- Connect to a database.
- Perform CRUD operations.
- Implement authentication and authorization.
- Build practical backend features.

By the end, you should understand how the different parts of a backend application work together and be able to build a functional backend system.

---

## Key Takeaways

Before moving forward, make sure you understand these concepts:

| Concept | What It Means |
|---|---|
| Backend | The server-side part of an application |
| Server | A system that receives and responds to requests |
| API | An interface that allows software systems to communicate |
| REST API | An API designed around REST architectural principles |
| HTTP | A protocol used for communication between clients and servers |
| HTTP Methods | Define the operation a client wants to perform |
| Status Codes | Indicate the outcome of an HTTP request |
| Routes | Define the endpoints through which requests enter the application |
| Controllers | Handle requests and responses |
| Services | Contain business logic |
| Models | Represent data structures and database operations |
| Middleware | Functions that run during the request-response process |
| Database | Stores and retrieves application data |
| Authentication | Verifies a user's identity |
| Authorization | Determines what a user is allowed to do |
| Validation | Checks whether submitted data meets requirements |
| Error Handling | Manages errors during application execution |
| Node.js | Allows JavaScript to run outside the browser |
| Express.js | A framework for building web applications and APIs with Node.js |

**The most important thing to understand:** Backend development is not simply about writing code that connects to a database. It is about designing and implementing the logic, rules, security, and communication systems that make an application function.