<h1 align="center">🛒 ShopMate</h1>

<h3 align="center">🤖 AI-Powered Full-Stack E-Commerce Platform</h3>

<p align="center">
⚡ Production-ready e-commerce platform with AI-powered product recommendations, secure payments, and a powerful admin dashboard.
</p>

<p align="center">
  🔗 <a href="https://ecommerce-ai-webapp.netlify.app/">Live Frontend</a> &nbsp; | &nbsp;
  🔗 <a href="https://ecommerce-admin-dashboard-mz.netlify.app/">Admin Dashboard</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-blue" />
  <img src="https://img.shields.io/badge/Backend-Node.js-green" />
  <img src="https://img.shields.io/badge/Database-PostgreSQL-blueviolet" />
  <img src="https://img.shields.io/badge/Payments-Stripe-orange" />
  <img src="https://img.shields.io/badge/AI-Groq%20(LLaMA3)-black" />
</p>

---

## 🌐 Live Demo

* 🛍️ **User App:** https://ecommerce-ai-webapp.netlify.app/
* 📊 **Admin Dashboard:** https://ecommerce-admin-dashboard-mz.netlify.app/
* 🔐 Admin Dashboard Demo:
Email: admin123@gmail.com
Password: admin123
## 💳 Stripe Test Payment Details

Use the following card details to test payments in development mode:

* **Card Number:** 4242 4242 4242 4242
* **Expiry Date:** Any future date (e.g., 12/34)
* **CVC:** Any 3-digit number (e.g., 123)
* **ZIP Code:** Any valid ZIP (e.g., 12345)

> ⚠️ These are test credentials provided by Stripe. No real money will be charged.


---

## 📌 Overview

ShopMate is a modern full-stack e-commerce application built to simulate a real-world online shopping experience. It integrates AI-powered product recommendations, secure authentication, payment processing, and a complete admin management system.

The project is designed with scalability, modular architecture, and real-world use cases in mind.

---

## ✨ Key Features

* 🔐 JWT-based Authentication & Authorization
* 🛍️ Product Browsing, Search & Filtering
* 🛒 Cart & Order Management System
* 💳 Secure Payments via Stripe
* 🤖 AI-Powered Product Recommendations
* 📊 Admin Dashboard (Products, Users, Orders)
* ☁️ Cloudinary Image Uploads
* 📧 Email Notifications (Nodemailer)
* 🔄 RESTful API Architecture
* ⚡ Fully Responsive UI

---

## 🧠 AI Capabilities

* Intelligent product recommendations using user prompts
* Context-aware filtering of products
* AI responses powered by **Groq API (LLaMA 3.1 model)**
* Structured JSON-based AI output for frontend consumption

---

## 🛠️ Tech Stack

### 🌐 Frontend (Client)

* React.js (Vite)
* Redux Toolkit
* Tailwind CSS
* Axios
* React Router

---

### 📊 Admin Dashboard

* React.js (Vite)
* Redux Toolkit
* Recharts

---

### 🔧 Backend

* Node.js
* Express.js
* PostgreSQL (`pg`)
* JWT Authentication

---

### 🔌 Integrations & Services

* Stripe (Payments)
* Groq API (LLaMA 3.1 AI Model)
* Cloudinary (Image Storage)
* Nodemailer (Email Service)

---

## 📂 Project Structure

```
ShopMate/
│
├── client/        # User frontend
├── dashboard/     # Admin panel
├── server/        # Backend API
│   ├── routes/
│   ├── controllers/
│   ├── config/
│   └── ...
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository


git clone https://github.com/MohammadArham1018/ShopMate_Ai_ecommerce.git
cd ShopMate_Ai_ecommerce


---

### 2️⃣ Setup Backend


cd server
npm install


Create `.env` file:


PORT=5000
DATABASE_URL=your_postgresql_url
JWT_SECRET=your_secret

STRIPE_SECRET_KEY=your_key
GROQ_API_KEY=your_key

CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

EMAIL_USER=your_email
EMAIL_PASS=your_password


Run backend:


npm run dev


---

### 3️⃣ Setup Frontend (Client)


cd client
npm install
npm run dev


---

### 4️⃣ Setup Admin Dashboard


cd dashboard
npm install
npm run dev


---



## 🚀 Why This Project Matters

* Demonstrates real-world e-commerce architecture
* Integrates AI into a practical application
* Implements secure payment workflow
* Shows scalable backend design
* Uses modern frontend tools with state management

---

## 🔮 Future Improvements

* 📦 Order tracking system
* 🧠 Advanced AI recommendation engine
* 💬 Real-time AI chat assistant
* ⚡ Performance optimization & caching
* 📱 Mobile application

---

## 👨‍💻 Author

**Mohammad Arham**
🔗 GitHub: https://github.com/MohammadArham1018

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
