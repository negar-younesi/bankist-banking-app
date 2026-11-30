
# 🏦 Bankist Banking App

A modern, responsive banking application built with **HTML5, CSS3, and Vanilla JavaScript**.

This project demonstrates practical JavaScript skills through an interactive banking dashboard with account management, financial calculations, money transfers, and asynchronous operations.

[🚀 Live Demo](https://negar-younesi.github.io/bankist-banking-app/)

---

## 📸 Preview

![Bankist Banking App](./Bankist-preview.png)

---

## ✨ Features

- Client-Side Authentication
- Account Balance Calculation
- Money Transfers Between Accounts
- Loan Requests with Asynchronous Processing
- Transaction History
- Transaction Sorting
- Financial Summary (Income, Expenses, Interest)
- Account Closure
- Automatic Session Timeout
- Local Storage Persistence
- Session Restoration
- Responsive Design
- International Currency and Date Formatting

---

## 🔐 Demo Accounts

| Account Holder | Username | PIN | Currency |
|---|---|---|---|
| Negra Younesi | `ny` | `1111` | EUR |
| Peyman Salehi | `ps` | `2222` | USD |

**Note:** These credentials are provided for demonstration purposes only.

---

## 🛠️ Technologies

- HTML5 (Semantic HTML)
- CSS3 (Grid, Flexbox, Media Queries)
- Vanilla JavaScript (ES6+)
- DOM API
- Web Storage API
- Intl API
- Google Fonts

---

## 🧠 Key JavaScript Concepts

- Higher-Order Functions
- Arrow Functions and Callback Functions
- Array Methods (`map`, `filter`, `reduce`, `some`, `sort`)
- DOM Manipulation and Event Handling
- State Management
- Input Validation and Data Integrity
- Error Handling with `try/catch`
- Asynchronous JavaScript (`setTimeout`, `setInterval`)
- Map and Set Data Structures
- Financial Calculations and Floating-Point Precision
- Currency and Date Formatting
- Session and Timer Management

---

## ⚡ Technical Highlights

- **Data Validation:** Validates account information loaded from Local Storage before initializing the application.
- **Financial Calculations:** Uses integer-based cent calculations to reduce floating-point precision issues.
- **Session Management:** Uses Session Storage to restore active sessions and manage automatic session timeouts.
- **Asynchronous Operations:** Simulates delayed loan processing using `setTimeout`.
- **Error Handling:** Handles storage-related errors and rolls back unsuccessful account updates.
- **Data Persistence:** Stores account information locally and restores it when the application is reopened.
- **Internationalization:** Uses the JavaScript Intl API for locale-aware currency and date formatting.
- **Responsive Layout:** Uses CSS Grid, Flexbox, and Media Queries to adapt the interface to different screen sizes.
- **Accessibility:** Includes semantic HTML, accessible form labels, keyboard focus styles, and reduced-motion support.

---

## 📂 Project Structure

```text
bankist-banking-app/
├── index.html
├── style.css
├── script.js
├── data.js
├── README.md
├── icon.png
├── logo.png
└── Bankist-flowchart.png
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/negar-younesi/bankist-banking-app.git
```

### 2. Navigate to the project directory

```bash
cd bankist-banking-app
```

### 3. Run the application

Open `index.html` directly in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

No additional dependencies, package installations, or build tools are required.

---

## 🔒 Security Disclaimer

This is an educational front-end project and is not intended for real financial transactions.

Authentication and account data are handled entirely on the client side. Account credentials are stored in browser-accessible storage and are not protected by a secure backend authentication system.

**Local Storage and Session Storage are not secure authentication mechanisms.**

Do not use real financial information or personal credentials with this application.

---

## 🎯 Project Goals

The main goal of this project is to demonstrate practical JavaScript development skills through an interactive banking application.

It focuses on:

- Writing structured and maintainable JavaScript.
- Managing application state and user interactions.
- Working with arrays and modern JavaScript data structures.
- Handling asynchronous operations and timers.
- Implementing financial calculations and input validation.
- Working with browser storage APIs.
- Building responsive and accessible user interfaces.

---

## 🔮 Future Improvements

- Backend Integration
- Secure Authentication
- Database Integration
- Automated Testing
- Transaction Search and Filtering
- Improved Data Security

---

## 👩‍💻 Author

**Negar Younesi**

Frontend Developer | JavaScript Developer

- GitHub: [@negar-younesi](https://github.com/negar-younesi)
- Repository: [Bankist Banking App](https://github.com/negar-younesi/bankist-banking-app)
- Live Demo: [Open Bankist](https://negar-younesi.github.io/bankist-banking-app/)

---

⭐ Feel free to explore the project and share your feedback.

**Built with Vanilla JavaScript.**
