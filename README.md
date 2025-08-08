# 🌿 Green Thumb - Express Server

This is the backend server for the **Green Thumb** gardening tips & community platform. It is built using **Node.js**, **Express.js**, and connected to **MongoDB**. It provides secure RESTful API endpoints to support user authentication, gardening tips management, and user profile data.

---

## 🚀 Features

- RESTful API using Express.js
- MongoDB with Mongoose for data modeling
- JWT-based authentication and protected routes
- Firebase Admin SDK (optional) for verifying frontend login tokens
- CORS and environment-based configuration
- Handles tips CRUD operations and user data securely

---

## ⚙️ Installation

1. **Clone the repository:**

```bash
git clone https://github.com/yourusername/green-thumb-server.git
```

2. **Navigate to the server directory:**

```bash
cd green-thumb-server
```

3. **Install dependencies:**

```bash
npm install
```

4. **Set up environment variables in a `.env` file:**

```ini
PORT=3000
MONGODB_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
```
*You may also need Firebase credentials if using Firebase Admin SDK.*

---

## 🧪 Running the Server

### For development (with auto-reload):

```bash
nodemon index.js
```

### For production:

```bash
node index.js
```

---

## 📡 API Base URL

When running locally:  
`http://localhost:3000/api`

You can connect the frontend (`green-thumb-client`) to this server using axios or fetch with the proper base URL.

---

## 🌐 Related Links

- 🔗 [Live Site](https://green-thumb-auth.web.app/)
- 📦 [Client Repository](https://github.com/yourusername/green-thumb-client)

---

## 🤝 Contributing

Contributions and improvements are welcome! Please fork the repo, create a branch, and make a pull request.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
