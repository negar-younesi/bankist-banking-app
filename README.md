🏦 Bankist Banking App

A modern, interactive, and responsive banking application built with Vanilla JavaScript, HTML5, and CSS3.

Bankist simulates essential banking operations through a clean and user-friendly dashboard. Users can manage accounts, transfer money, request loans, and track their financial activities.

<p align="center">
<a href="https://negar-younesi.github.io/bankist-banking-app/">
<strong>🚀 LIVE DEMO</strong>
</a>
</p>

✨ Features
🔐 User Authentication – Login using account-specific usernames and PINs.
💰 Account Balance – Calculate and display the current account balance.
💸 Money Transfers – Transfer money between registered accounts.
🏦 Loan Requests – Request loans with eligibility validation and simulated asynchronous approval.
📊 Financial Summary – Display total income, expenses, and earned interest.
📋 Transaction History – View deposits and withdrawals with formatted dates.
↕️ Transaction Sorting – Sort transactions by amount.
❌ Account Management – Close an account after credential verification.
⏱️ Automatic Logout – Automatically log out after five minutes.
💾 Data Persistence – Store account data using Local Storage.
🔄 Session Restoration – Restore the current session after refreshing the page.
🌍 International Formatting – Format currencies and dates using the JavaScript Intl API.
📱 Responsive Design – Adapted for desktop, tablet, and mobile devices.
🔐 Demo Accounts

Use the following credentials to explore the application:

Account Holder	Username	PIN	Currency
Negra Younesi	ny	1111	EUR (€)
Peyman Salehi	ps	2222	USD ($)

Demo Instructions:

Open the Live Demo.
Enter one of the usernames and its corresponding PIN.
Explore the banking features.
These credentials are for educational and demonstration purposes only.
🛠️ Technologies Used
Technology	Purpose
HTML5	Application structure
CSS3	Styling and responsive design
JavaScript ES6+	Application logic and interactivity
DOM API	Dynamic user interface
Local Storage	Account data persistence
Session Storage	Session restoration
Intl API	Currency and date formatting
Array Methods	Data processing and calculations
Map & Set	Managing pending loan requests
setTimeout & setInterval	Asynchronous operations and timers
🧠 JavaScript Concepts

This project demonstrates practical knowledge of:

Strict Mode
Arrow Functions and Function Expressions
Higher-Order Functions
Array Methods (map, filter, reduce, find, some)
DOM Manipulation
Event Handling
State Management
Input Validation
Asynchronous JavaScript
Timer Management
Error Handling (try...catch)
Browser Storage APIs
Internationalization with Intl.NumberFormat and Intl.DateTimeFormat
📂 Project Structure
text
bankist-banking-app/
│
├── index.html
├── style.css
├── script.js
├── data.js
├── README.md
│
├── icon.png
├── logo.png
└── Bankist-flowchart.png

⚙️ Getting Started
1. Clone the repository
bash
git clone https://github.com/negar-younesi/bankist-banking-app.git

2. Navigate to the project directory
bash
cd bankist-banking-app

3. Run the application

Open index.html in your browser or use the Live Server extension in Visual Studio Code.

No additional dependencies or build tools are required.

📱 Responsive Design

Bankist is designed to provide a consistent experience across different screen sizes:

Desktop computers
Laptops
Tablets
Mobile devices
🔒 Security Disclaimer

Bankist is an educational front-end project and is not intended for real financial transactions.

Authentication and account data are handled on the client side. Local Storage and Session Storage do not provide secure authentication or protection against unauthorized access.

A production banking application would require secure server-side authentication, authorization, transaction processing, and database management.

🎯 Project Goals

The main goal of this project was to strengthen practical JavaScript development skills by building an interactive application that combines:

DOM manipulation
State management
Asynchronous operations
Financial calculations
Data validation
Responsive user interface development
🔮 Future Improvements
Backend integration
Secure authentication
Database integration
Automated testing
Transaction search and filtering
Enhanced accessibility
👨‍💻 Author

Negar Younesi

Frontend Developer | JavaScript Developer

GitHub: @negar-younesi
Repository: Bankist Banking App
Live Demo: Open Bankist

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.

Built with Vanilla JavaScript and passion for web development.