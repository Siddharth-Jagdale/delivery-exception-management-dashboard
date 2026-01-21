📦 Delivery Exception Management Dashboard (Frontend)
📌 Project Overview

This project is a frontend-only internal dashboard built for GreyAtom Logistics Pvt. Ltd. (Internal Operations Tools Team) as part of a Full Stack Web Development Internship (MERN Stack).

GreyAtom Logistics handles thousands of daily deliveries across multiple cities. Delivery failures (delivery exceptions) were previously reported informally, causing poor tracking and delayed resolution.

This dashboard provides a simple, clean, and efficient UI for operations managers to log, track, filter, and resolve delivery issues.

⚠️ This is Version 1 (Frontend Prototype) built using only HTML, CSS, and JavaScript, as per the assignment constraints.

🛠️ Tech Stack Used

HTML5 – Structure & semantics

CSS3 – Styling & layout (corporate dashboard UI)

Vanilla JavaScript – DOM manipulation & interactivity

❌ Not Used (as per instructions)

No frameworks (React, Vue, etc.)

No backend / APIs

No databases

No LocalStorage

No external libraries

🎯 Features Implemented
1️⃣ Delivery Exception Form

Report new delivery issues

Required field validation

Fields:

Delivery ID (unique)

Customer Name

Issue Type

Priority (Low / Medium / High)

Notes (optional)

Prevents page reload on submission

2️⃣ Exceptions Dashboard (Table)

Displays all reported delivery exceptions

Columns:

Delivery ID

Customer Name

Issue Type

Priority

Status (Open / Resolved)

Actions

3️⃣ Row Actions

Resolve Issue

Changes status from Open → Resolved

Visually highlights resolved rows

Disables resolve button after use

Delete Issue

Confirmation prompt before deletion

Removes issue from dashboard

4️⃣ Filters

Filter by Issue Type

Filter by Status (Open / Resolved)

Uses DOM-based show/hide (no data deletion)

5️⃣ Dashboard Enhancements (Bonus)

Live count of:

Open issues

Resolved issues

High-priority issues highlighted visually

Clean, professional internal dashboard UI

🧠 Business Logic Implemented

Unique Delivery ID enforcement

Duplicate Delivery IDs are not allowed

Event Delegation

Efficient handling of dynamically created buttons

State Management via DOM

Status, filters, and counters are always synchronized

⚠️ Known & Expected Limitations

Data is not persistent

All records are cleared on page refresh

👉 This behavior is expected because:

The project is frontend-only

No backend or database is implemented

LocalStorage usage was explicitly restricted

In a real-world production system, data persistence would be handled by backend APIs and a database.

📁 Project Structure
delivery-exception-dashboard/
│
├── index.html # HTML structure
├── style.css # Styling and layout
├── script.js # JavaScript logic (DOM manipulation)
└── README.md # Project documentation

🚀 How to Run the Project

Download or clone the repository

Open index.html in any modern web browser

Use the form to add delivery exceptions

Manage issues using resolve, delete, and filters

No additional setup is required.

📌 Learning Outcomes

Through this project, I gained hands-on experience with:

DOM manipulation using vanilla JavaScript

Event delegation

Frontend validation and business rules

UI/UX principles for internal dashboards

Writing clean, maintainable frontend code

Understanding frontend vs backend responsibilities

👤 Author

Siddharth
Frontend Intern – Full Stack Web Development (MERN)
EdiGlobe Internship Program

🏁 Final Note

This project focuses on clarity, correctness, and real-world usability, rather than advanced frameworks.
It serves as a strong foundation for extending the application into a full MERN-stack solution in future phases.
