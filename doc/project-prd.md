# Casa Vera — Backend Product Requirements Document (PRD)

## 1. Project Overview

### Project Name
Casa Vera Real Estate Backend API

### Project Description
Build a RESTful backend API for the existing Casa Vera real estate website.

The website frontend has already been developed using Webflow and cloned. The backend will power the public website and provide APIs for an administrative dashboard where authorized users can manage property listings, agents, customer inquiries and testimonials.

### Project Objectives

1. Allow administrators to create and manage property listings.
2. Provide property data to the existing public website.
3. Allow visitors to submit property inquiries and viewing requests.
4. Allow administrators to manage agents.
5. Manage customer testimonials displayed on the website.
6. Provide secure authentication for administrative users.

### Project Scope

The project consists of two major parts:

- **Public API:** Provides property listings, property details and published testimonials. It also accepts customer inquiries.
- **Admin API:** Provides authenticated access to manage properties, agents, inquiries and testimonials.

No public-facing frontend or admin dashboard UI needs to be developed as part of this backend project.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Cloudinary | Property and profile image storage |
| Multer | File upload handling |
| dotenv | Environment variables |
| cors | Cross-origin resource sharing |

---

## 3. User Roles and Permissions

The application will support two user roles.

### Administrator

Administrators have full access to the management system.

Permissions:
- Create, view, update and delete properties.
- Create, view, update and delete agents.
- View and manage customer inquiries.
- Create, edit and delete testimonials.
- Manage property publication and availability.
- View dashboard statistics.
- Create and manage agent accounts.

### Agent

Agents have limited administrative access.

Permissions:
- View property listings.
- Manage assigned properties.
- View inquiries assigned to them.
- Update inquiry status.
- View their own profile.

### Authentication Requirements

- Users must authenticate using email and password.
- Passwords must be hashed using bcryptjs.
- Authentication must use JWT.
- Protected endpoints must validate JWT tokens.
- Users must have role-based permissions.
- Public registration must not be available.
- Initial administrator account must be created through a seed script or controlled setup process.

---

# 4. Database Models

The application will initially contain four main collections:

1. User
2. Property
3. Inquiry
4. Testimonial

All schemas should use Mongoose timestamps where appropriate.

## 4.1 User Model

The User collection manages administrators and agents.

| Field | Type | Required | Description |
|---|---|---|---|
| name | String | Yes | Full name |
| email | String | Yes | Unique email address |
| password | String | Yes | Hashed password |
| role | String | Yes | admin or agent |
| phone | String | No | Contact number |
| profileImage | String | No | Profile image URL |
| isActive | Boolean | Yes | Account activation status |
| timestamps | Boolean | — | createdAt and updatedAt |

**Validation:**
- Email must be unique.
- Email must be stored in lowercase.
- Password must be hashed before saving.
- Role must be either admin or agent.
- Inactive accounts cannot authenticate.

## 4.2 Property Model

The Property collection stores all real estate listings displayed on the Casa Vera website.

### Basic Information

| Field | Type | Required | Description |
|---|---|---|---|
| title | String | Yes | Property name |
| slug | String | Yes | Unique URL-friendly identifier |
| description | String | Yes | Full property description |
| overview | String | No | Short property introduction |
| price | Number | Yes | Property price |
| currency | String | Yes | Price currency |

Example property names:
- The Birch Residence
- The Aspen Retreat

### Address

The address should be an embedded object.

| Field | Type | Required |
|---|---|---|
| street | String | Yes |
| city | String | Yes |
| state | String | Yes |
| zipCode | String | No |
| country | String | Yes |

### Property Specifications

The specifications should be an embedded object.

| Field | Type | Required |
|---|---|---|
| beds | Number | Yes |
| baths | Number | Yes |
| sqFt | Number | Yes |
| lotSqFt | Number | No |
| yearBuilt | Number | No |

### Property Images

The property should support multiple images.

Each image should contain:

| Field | Type | Description |
|---|---|---|
| url | String | Image URL |
| publicId | String | Cloudinary public ID |
| isFeatured | Boolean | Primary listing image |

The first or featured image should be usable as the property thumbnail on the public website.

### Amenities

An array of strings representing property features.

Examples:
- Floor-to-Ceiling Windows
- Smart Home Features
- Private Garden
- Swimming Pool
- Garage
- Modern Kitchen

### Neighbourhood Information

An array of nearby facilities.

Each item should contain:

| Field | Type |
|---|---|
| name | String |
| distance | Number |
| unit | String |

Example:

- Shopping Mall — 2 km
- Hospital — 1.5 km
- School — 800 m

### Location Coordinates

An embedded object containing:

| Field | Type |
|---|---|
| latitude | Number |
| longitude | Number |

### Agent Assignment

| Field | Type | Description |
|---|---|---|
| assignedAgent | ObjectId | Reference to User |
| createdBy | ObjectId | Reference to User who created the listing |

A property can have one assigned agent.

### Property Status

| Field | Type | Values |
|---|---|---|
| status | String | available, pending, sold |
| isFeatured | Boolean | true or false |
| isPublished | Boolean | true or false |

**Important distinctions:**
- `status` describes the property's availability.
- `isPublished` determines whether the property is visible publicly.
- `isFeatured` determines whether it appears in featured property sections.

### Example Property Document

```javascript
{
  title: "The Birch Residence",
  slug: "the-birch-residence",
  description: "A beautiful modern residential property.",
  price: 1080000,
  currency: "USD",

  address: {
    street: "Birch Avenue 33",
    city: "San Francisco",
    state: "California",
    zipCode: "94102",
    country: "USA"
  },

  specs: {
    beds: 3,
    baths: 2,
    sqFt: 2400,
    lotSqFt: 3000,
    yearBuilt: 2022
  },

  images: [],
  amenities: [
    "Modern Kitchen",
    "Private Garden"
  ],

  neighbourhood: [],
  location: {
    latitude: 0,
    longitude: 0
  },

  assignedAgent: "AGENT_OBJECT_ID",
  createdBy: "ADMIN_OBJECT_ID",

  status: "available",
  isFeatured: true,
  isPublished: true
}
```

The sample property values are illustrative seed data.

## 4.3 Inquiry Model

The Inquiry collection manages messages and requests submitted by visitors.

It supports two inquiry types:

- General agent contact.
- Property viewing requests.

| Field | Type | Required | Description |
|---|---|---|---|
| type | String | Yes | viewing or agent_contact |
| fullName | String | Yes | Visitor's full name |
| email | String | Yes | Visitor's email |
| phone | String | No | Contact number |
| message | String | No | Additional message |
| preferredDate | Date | No | Requested viewing date |
| property | ObjectId | No | Reference to Property |
| assignedAgent | ObjectId | No | Reference to User |
| status | String | Yes | Inquiry status |
| adminNotes | String | No | Internal administrative notes |

### Inquiry Status

Allowed values:
- new
- contacted
- scheduled
- closed

### Business Rules

- Visitors can submit inquiries without authentication.
- Viewing requests should reference a property.
- General agent inquiries may not reference a property.
- Administrators can view all inquiries.
- Agents can view inquiries assigned to them.
- Administrators can assign inquiries to agents.
- Agents and administrators can update inquiry statuses.
- Internal notes must never be exposed through public API responses.

## 4.4 Testimonial Model

The Testimonial collection manages client stories displayed on the public website.

| Field | Type | Required | Description |
|---|---|---|---|
| clientName | String | Yes | Client's name |
| city | String | Yes | Client's city |
| quote | String | Yes | Testimonial content |
| avatarUrl | String | No | Client profile image |
| property | ObjectId | No | Related property |
| isPublished | Boolean | Yes | Public visibility |
| timestamps | Boolean | — | createdAt and updatedAt |

### Business Rules

- Administrators can create, edit and delete testimonials.
- Only published testimonials are returned publicly.
- Testimonials can optionally be associated with properties.

---

# 5. Database Relationships

The database should implement the following relationships:

### User and Property

One user can manage multiple properties.

- User → Property: One-to-Many
- Property → User: Many-to-One through assignedAgent.
- Property → User: Many-to-One through createdBy.

### Property and Inquiry

One property can receive multiple inquiries.

- Property → Inquiry: One-to-Many
- Inquiry → Property: Many-to-One

The property reference is optional for general inquiries.

### User and Inquiry

One agent can handle multiple inquiries.

- User → Inquiry: One-to-Many
- Inquiry → User: Many-to-One through assignedAgent.

### Property and Testimonial

One property can be associated with multiple testimonials.

- Property → Testimonial: One-to-Many
- Testimonial → Property: Many-to-One.

---

# 6. API Endpoints

Base URL: `/api`

All endpoints should return JSON responses.

## 6.1 Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /auth/login | Public | Authenticate user |
| GET | /auth/me | Protected | Get authenticated user |
| POST | /auth/logout | Protected | Logout endpoint if token-based session handling is implemented |

Account creation should be handled by a protected administrator operation or a seed script, not public registration.

## 6.2 Property Endpoints

### Public Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | /properties | Get published properties |
| GET | /properties/featured | Get featured properties |
| GET | /properties/:slug | Get property details |

Public property responses must exclude unpublished properties.

### Protected Admin Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /properties/admin | Admin/Agent | Get manageable properties |
| POST | /properties | Admin | Create property |
| PATCH | /properties/:id | Admin | Update property |
| DELETE | /properties/:id | Admin | Delete property |
| PATCH | /properties/:id/status | Admin | Update availability |
| PATCH | /properties/:id/featured | Admin | Toggle featured status |
| PATCH | /properties/:id/publish | Admin | Publish or unpublish |

Agents may update only properties assigned to them, according to the permissions defined above.

### Property Filtering

The GET `/properties` endpoint should support:

| Query Parameter | Description |
|---|---|
| featured | Filter featured properties |
| status | Filter by availability |
| city | Filter by city |
| minPrice | Minimum property price |
| maxPrice | Maximum property price |
| minBeds | Minimum bedrooms |
| minBaths | Minimum bathrooms |
| search | Search property title or address |
| sort | Sort by price or creation date |
| page | Pagination page |
| limit | Number of results |

Example:

`GET /api/properties?city=San Francisco&minPrice=500000&maxPrice=2000000&page=1&limit=10`

## 6.3 Image Upload Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /properties/:id/images | Admin | Upload property images |
| DELETE | /properties/:id/images/:imageId | Admin | Delete property image |

Image uploads should use Multer to process multipart form data and Cloudinary for permanent storage.

Deleting an image should also remove it from Cloudinary.

## 6.4 Agent Management

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /agents | Admin/Agent | Get agents |
| GET | /agents/:id | Admin/Agent | Get agent details |
| POST | /agents | Admin | Create agent account |
| PATCH | /agents/:id | Admin | Update agent |
| DELETE | /agents/:id | Admin | Remove or deactivate agent |

Deleting an agent must not leave assigned property and inquiry references unmanaged. The administrator should reassign those records or deactivate the account.

## 6.5 Inquiry Management

### Public Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /inquiries | Submit inquiry |

### Protected Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /inquiries | Admin/Agent | Get inquiries |
| GET | /inquiries/:id | Admin/Assigned Agent | Get inquiry details |
| PATCH | /inquiries/:id | Admin/Assigned Agent | Update inquiry |
| DELETE | /inquiries/:id | Admin | Delete inquiry |

Inquiry filtering should support:

- Status.
- Inquiry type.
- Property.
- Assigned agent.
- Pagination.

## 6.6 Testimonial Management

### Public Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | /testimonials | Get published testimonials |

### Protected Routes

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /testimonials/admin | Admin | Get all testimonials |
| POST | /testimonials | Admin | Create testimonial |
| PATCH | /testimonials/:id | Admin | Update testimonial |
| DELETE | /testimonials/:id | Admin | Delete testimonial |

---

# 7. Admin Dashboard Statistics

Create an endpoint:

`GET /api/admin/stats`

Access: Administrator only.

The endpoint should return:

- Total number of properties.
- Number of available properties.
- Number of pending properties.
- Number of sold properties.
- Number of featured properties.
- Total number of inquiries.
- Number of new inquiries.
- Number of scheduled viewings.
- Total number of agents.
- Total number of published testimonials.

Use Mongoose aggregation or countDocuments() where appropriate.

---

# 8. Backend Architecture

Use a modular MVC-inspired architecture with separate services for business logic.

```text
casavera-backend/
│
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── property.controller.js
│   │   ├── agent.controller.js
│   │   ├── inquiry.controller.js
│   │   └── testimonial.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── property.service.js
│   │   ├── agent.service.js
│   │   ├── inquiry.service.js
│   │   └── testimonial.service.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Property.js
│   │   ├── Inquiry.js
│   │   └── Testimonial.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── property.routes.js
│   │   ├── agent.routes.js
│   │   ├── inquiry.routes.js
│   │   └── testimonial.routes.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   ├── upload.middleware.js
│   │   └── error.middleware.js
│   │
│   ├── utils/
│   │   ├── generateSlug.js
│   │   └── ApiError.js
│   │
│   ├── scripts/
│   │   └── seedAdmin.js
│   │
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

### Architectural Responsibilities

**Routes**
- Define API endpoints.
- Connect endpoints to middleware and controllers.

**Controllers**
- Receive HTTP requests.
- Extract parameters and request data.
- Call appropriate service functions.
- Return HTTP responses.

**Services**
- Contain application business logic.
- Interact with database models.
- Perform operations and return results.

**Models**
- Define MongoDB document structures.
- Define validation rules and relationships.

**Middlewares**
- Authenticate users.
- Authorize user roles.
- Process uploads.
- Handle errors.

**Config**
- Manage database and third-party service connections.

---

# 9. API Response Standards

All successful responses should follow a consistent structure.

### Success Response

```json
{
  "success": true,
  "message": "Properties retrieved successfully",
  "data": []
}
```

### Paginated Response

```json
{
  "success": true,
  "message": "Properties retrieved successfully",
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Property not found"
}
```

Use appropriate HTTP status codes:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Validation error |
| 500 | Internal server error |

---

# 10. Security and Validation

The backend must implement:

- Password hashing using bcryptjs.
- JWT authentication.
- Role-based authorization.
- Request body validation.
- Unique email and property slug constraints.
- Image file type and size validation.
- Environment variable protection.
- Centralized error handling.
- CORS configuration.
- Rate limiting for authentication and public inquiry endpoints.
- Protection against unauthorized property and inquiry modifications.

Never expose password hashes, JWT secrets, internal admin notes or other sensitive information in API responses.

---

# 11. Development Milestones

Development should follow these milestones.

### Milestone 1: Project Setup
- Initialize Node.js project.
- Install dependencies.
- Configure Express.
- Configure environment variables.
- Connect MongoDB.
- Create basic server and health-check endpoint.

### Milestone 2: Database Models
- Create User model.
- Create Property model.
- Create Inquiry model.
- Create Testimonial model.
- Establish relationships.
- Add validation rules.

### Milestone 3: Property API
- Implement property creation.
- Implement property retrieval.
- Implement property updates.
- Implement property deletion.
- Implement filtering and pagination.
- Implement featured and publication management.

### Milestone 4: Authentication
- Implement admin login.
- Hash passwords.
- Generate JWT tokens.
- Create authentication middleware.
- Implement role-based authorization.
- Seed initial administrator.

### Milestone 5: Image Uploads
- Configure Cloudinary.
- Configure Multer.
- Implement multiple property image uploads.
- Implement image deletion.

### Milestone 6: Agent Management
- Implement agent creation.
- Implement agent retrieval.
- Implement agent updates.
- Implement agent assignment to properties.

### Milestone 7: Inquiry Management
- Implement public inquiry submission.
- Implement inquiry retrieval.
- Implement agent assignment.
- Implement inquiry status updates.
- Implement inquiry filtering.

### Milestone 8: Testimonial Management
- Implement testimonial creation.
- Implement testimonial retrieval.
- Implement testimonial updates.
- Implement publication management.

### Milestone 9: Dashboard Statistics
- Implement administrative statistics.
- Test aggregation and counting operations.

### Milestone 10: Testing and Deployment
- Test endpoints using Postman.
- Test authentication and permissions.
- Test validation and error handling.
- Prepare production environment.
- Deploy backend API.

---

# 12. Acceptance Criteria

The project will be considered complete when:

1. The Express server runs successfully.
2. MongoDB connection works.
3. Administrators can authenticate securely.
4. Role-based access restrictions work.
5. Administrators can perform property CRUD operations.
6. Properties can be published, unpublished and featured.
7. The public API returns the correct property information.
8. Property filtering and pagination work.
9. Property images can be uploaded and deleted.
10. Agents can be created and assigned to properties.
11. Visitors can submit inquiries without logging in.
12. Administrators can manage inquiries.
13. Testimonials can be managed and retrieved publicly.
14. Dashboard statistics return accurate results.
15. All endpoints return consistent responses and appropriate HTTP status codes.

---

# 13. Out of Scope

The initial project will not include:

- Payment processing.
- Property purchase transactions.
- Mortgage processing.
- Customer account registration.
- Customer authentication.
- Property booking payments.
- Real-time messaging.
- Email marketing automation.
- A new public website.
- Development of the admin dashboard interface.

These features may be considered in future versions.

---

# 14. Final Deliverable

A functional, modular Express.js and MongoDB REST API that powers the existing Casa Vera website and supports property management through an administrative dashboard.

The backend must be maintainable, secure, documented and ready for integration with the existing frontend.