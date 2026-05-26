<p align="center">
  <img 
    src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1400&auto=format&fit=crop" 
    alt="Express Ecommerce Error Handling"
    width="100%"
  />
</p>

<h1 align="center">🚀 Express Ecommerce Error Handling</h1>

<p align="center">
  Scalable Express.js ecommerce API with controllers, services, and centralized error handling middleware.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Architecture-Scalable-success" />
  <img src="https://img.shields.io/badge/Error%20Handling-Centralized-red" />
  <img src="https://img.shields.io/badge/Status-Active-blue" />
</p>

---

# 📚 Overview

This project demonstrates a professional backend architecture using:

- Node.js
- Express.js
- Controllers
- Services
- Centralized Error Handling
- HTML Form Integration
- Axios POST Requests

The application follows a scalable structure where routes, controllers, services, and middleware are separated for better maintainability and readability.

---

# ✨ Features

✅ Express Server Setup  
✅ Modular Folder Structure  
✅ Controllers Architecture  
✅ Services Layer Pattern  
✅ Centralized Error Handling  
✅ HTML Form Integration  
✅ Axios POST Requests  
✅ REST API Endpoints  
✅ Dynamic User Input Handling  
✅ Professional Backend Structure

---

# 🏗️ Project Architecture

```mermaid
flowchart TD

    A[Client / Browser]

    A --> B[Routes]

    B --> C[Controllers]

    C --> D[Services]

    D --> E[Response]

    C --> F[Centralized Error Handler]

    F --> G[Structured Error Response]
```

---

# 📁 Folder Structure

```bash
express-ecommerce-error-handling/
│
├── controllers/
│   └── productController.js
│
├── middleware/
│   └── errorHandler.js
│
├── public/
│   └── js/
│       └── product.js
│
├── routes/
│   └── productRoutes.js
│
├── services/
│   └── productService.js
│
├── VIEW/
│   └── products.html
│
├── server.js
├── package.json
├── .gitignore
└── README.md
```

---

# ⚙️ Tech Stack

| Technology | Usage |
|---|---|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| HTML | Frontend Form |
| Axios | Sending POST Requests |
| JavaScript | Application Logic |

---

# 🚀 Getting Started

# 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/express-ecommerce-error-handling.git
```

---

# 2️⃣ Open Project

```bash
cd express-ecommerce-error-handling
```

---

# 3️⃣ Install Dependencies

```bash
npm install
```

---

# 4️⃣ Run Server

```bash
node server.js
```

---

# 🌐 Open Browser

```bash
http://localhost:3000/api/products
```

---

# 📄 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Render HTML Form |
| GET | `/api/products/all` | Fetch all products |
| GET | `/api/products/:id` | Fetch product by ID |
| POST | `/api/products` | Add a new product |

---

# 📦 Example Requests

# GET Product By ID

```bash
GET /api/products/1
```

Response:

```txt
Fetching product with ID: 1
```

---

# POST Product

```json
POST /api/products

{
  "productName": "Laptop"
}
```

Response:

```txt
Product Added: Laptop
```

---

# ❌ Error Handling Example

Request:

```json
POST /api/products

{}
```

Response:

```json
{
  "success": false,
  "message": "Product name is required"
}
```

---

# 🧠 Concepts Covered

- Express Routing
- Controllers
- Services
- Middleware
- Centralized Error Handling
- GET Requests
- POST Requests
- Axios Integration
- HTML Forms
- REST APIs
- Modular Backend Architecture

---

# 🚀 Future Improvements

- MongoDB Integration
- Authentication & Authorization
- JWT Tokens
- Product Database
- CRUD Operations
- Docker Support
- API Validation
- Unit Testing

---

# 🤝 Contributing

Pull requests are welcome.

If you'd like to improve the project:

- Fork the repository
- Create a new branch
- Commit changes
- Open a Pull Request

---

# 📄 License

This project is licensed under the ISC License.

---

# 👨‍💻 Author

# Yashav Shukla

Passionate Full-Stack Developer focused on building scalable backend systems and modern web applications.

### Connect With Me

- GitHub: https://github.com/yashav-shukla

---

# ⭐ Support

If you like this project:

- Star the repository ⭐
- Fork the project 🍴
- Share with developers 🚀

---

<p align="center">
  Made with ❤️ by Yashav Shukla
</p>