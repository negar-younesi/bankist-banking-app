🏦 Bankist — Modern Banking Application

A modern, responsive banking application built with Vanilla JavaScript, HTML5, and CSS3. Bankist simulates essential banking operations through a clean user interface, providing an interactive experience for managing accounts, transferring money, requesting loans, and tracking financial activities.

🚀 Live Demo

View Live Demo

📸 Preview

<!-- Add your project screenshot here -->

!Bankist Preview

✨ Features
User Authentication: Log in using account-specific usernames and PINs.
Account Dashboard: View account balance and financial activity.
Money Transfers: Transfer money between registered accounts with input validation.
Loan Requests: Request loans based on account activity, with simulated asynchronous approval.
Account Management: Close an account after credential verification.
Transaction History: View deposits and withdrawals with formatted dates and amounts.
Transaction Sorting: Sort movements by transaction amount.
Financial Summary: View total income, expenses, and earned interest.
Automatic Logout: Automatically log out after five minutes of inactivity.
Session Persistence: Restore the current session after refreshing the page.
Responsive Design: Adapted layouts for desktop, tablet, and mobile devices.
International Formatting: Display dates and currencies using the JavaScript Internationalization API.
🛠️ Technologies Used
Technology Purpose
HTML5 Application structure
CSS3 Styling and responsive layouts
JavaScript (ES6+) Application logic and interactivity
DOM API Dynamic UI manipulation
Array Methods Data processing and calculations
Map & Set Managing pending loan requests
Local Storage Client-side account data persistence
Session Storage Session restoration
Intl API Currency and date formatting
setTimeout & setInterval Asynchronous operations and logout timer
🧠 Key JavaScript Concepts

This project demonstrates practical knowledge of modern JavaScript concepts:

Strict Mode
Arrow Functions and Function Expressions
Higher-Order Functions
Array Methods (map, filter, reduce, find, some)
DOM Manipulation and Event Handling
Event Delegation Concepts
State Management
Asynchronous JavaScript
Timer Management
Data Validation
Error Handling with try...catch
Browser Storage APIs
Internationalization with Intl.NumberFormat and Intl.DateTimeFormat
📂 Project Structure
text
bankist/
│
├── index.html
├── style.css
├── script.js
│
└── README.md

⚙️ Getting Started

1. Clone the repository
   bash
   git clone YOUR_GITHUB_REPOSITORY_URL

2. Navigate to the project directory
   bash
   cd bankist

3. Run the application

Open index.html in your browser or use the Live Server extension in Visual Studio Code.

No additional dependencies or build tools are required.

🔐 Demo Accounts

🔐 Demo Accounts

You can use the following demo credentials to log in and explore the application's features.

Account Holder Username PIN Currency
Negra Younesi ny 1111 EUR (€)
Peyman Salehi ps 2222 USD ($)
Available Operations

After logging in, you can explore:

View account balance and transaction history.
Transfer money between demo accounts.
Request a loan.
Sort transactions.
View income, expenses, and interest summaries.
Close an account.
Experience automatic logout after five minutes.
Note: These are demo credentials for educational and testing purposes only. This application does not handle real financial transactions.

📱 Responsive Design

Bankist is designed to provide a consistent experience across different screen sizes.

Desktop: Two-column banking dashboard.
Tablet: Adapted single-column layout.
Mobile: Compact interface with responsive forms and transaction history.
🔒 Security Disclaimer

Bankist is an educational front-end project and is not intended for real financial transactions.

Authentication and account data are handled on the client side. Browser storage does not provide secure authentication or protection against unauthorized access.

A production banking application would require secure server-side authentication, authorization, transaction validation, and database management.

🎯 Project Goals

The main goal of this project was to strengthen practical JavaScript skills by building an interactive application that combines DOM manipulation, state management, asynchronous operations, financial calculations, and responsive UI design.

🔮 Future Improvements

Potential improvements include:

Backend integration and secure authentication.
Database integration for persistent account management.
Automated unit and integration testing.
Improved accessibility.
Transaction filtering and search.
Enhanced error handling and validation.
👨‍💻 Author

Negar Younesi

Frontend Developer | JavaScript Enthusiast

GitHub:https://github.com/negar-younesi/bankist-banking-app

⭐ If you find this project interesting, feel free to explore the source code and share your feedback.

Built with passion and Vanilla JavaScript.
