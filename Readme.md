🚀 Authentication UI (Login & Signup)

A modern Login & Signup UI built using HTML + Tailwind CSS with a neumorphic dark design and glow effects, designed to work seamlessly with a Node.js + Express backend.

✨ Features

🌙 Dark neumorphic UI

💎 Soft inner & outer shadows

🔘 Pill-shaped inputs

🌈 Cyan / Teal glowing buttons

📱 Fully responsive design

⚡ Tailwind CSS (no custom CSS)

🔐 Ready for backend authentication

🛠 Tech Stack
Technology Usage
HTML5 Structure
Tailwind CSS Styling
Node.js Backend
Express.js Routing
EJS / HTML Rendering views
📂 Project Structure
project/
│
├── views/
│ ├── login.ejs
│ ├── signup.ejs
│
├── public/
│ └── (optional assets)
│
├── app.js
├── package.json
└── README.md

🧾 Login Page

Email input

Password input

Glowing login button

Link to create account

Route

POST /login

🧾 Signup Page

Username

Email

Create password

Confirm password

Glowing create account button

Route

POST /signup

⚙️ Backend Example (Express)
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/login", (req, res) => {
res.render("login");
});

app.post("/login", (req, res) => {
// authentication logic
res.send("Logged in");
});

app.get("/signup", (req, res) => {
res.render("signup");
});

app.post("/signup", (req, res) => {
// register logic
res.send("Account created");
});

app.listen(3000, () => {
console.log("Server running on port 3000");
});

▶️ How to Run
npm install
node app.js

Then open:

http://localhost:3000/login

🎨 UI Design Inspiration

Neumorphism

Glassmorphism

Modern SaaS authentication screens

📌 Future Improvements

✅ Password show/hide toggle

✅ Validation messages

🔒 JWT authentication

🧠 MongoDB integration

🎬 Login / Signup animation toggle

🤝 Contributing

Pull requests are welcome.
For major changes, please open an issue first.

🧑‍💻 Author

Pratham Tejani
Frontend + Backend Developer
Passionate about clean UI & scalable backend 🚀

⭐ Support

If you like this project, give it a ⭐ on GitHub
It motivates a lot ❤️
