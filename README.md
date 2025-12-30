# Event Manager - TypeScript Web Application

## 1. Project Presentation
[cite_start]This application is a mini web platform developed for the end-of-semester project at Institut Saint Jean[cite: 1, 3]. [cite_start]It is designed to manage institutional events, allowing users to browse, view details, and register for various activities such as conferences and workshops[cite: 7, 22].

**Functional Goals:**
* [cite_start]Provide a centralized interface for event creation and discovery[cite: 7].
* [cite_start]Ensure data integrity using Object-Oriented Programming (OOP) principles[cite: 9].
* [cite_start]Manage registration constraints such as date validity and seat capacity[cite: 33, 34].

**Tech Stack:**
* [cite_start]**Language:** TypeScript (Strictly no plain JavaScript)[cite: 41].
* [cite_start]**UI:** Functional HTML5 and CSS3 (No frameworks like React or Angular)[cite: 11, 12].
* [cite_start]**Storage:** In-memory structured arrays (No external database)[cite: 12, 39].

---

## 2. Implemented Features
| Feature | Status |
| :--- | :--- |
| Create events (Title, Desc, Date, Location, Category, Capacity)  | OK |
| Display full event list  | OK |
| Filter events (by category / date)  | OK |
| Event detail page  | OK |
| User registration (Full name, Institutional email)  | missing |
| Duplicate registration protection  | missing|
| Capacity and Date control  | OK |
| **Bonus:** Responsive design / Dark mode |  OK  |

---

## 3. Project Structure
The project follows the mandatory modular architecture:

```text
event-app/
├── htmlpages/
     └──welcome.html          # Main UI entry point 
├── styles/
│   └── main.css        # Complete CSS styling 
├── tsconfig.json       # TypeScript compilation settings 
├── package.json        # Project metadata and npm scripts 
├── .gitignore          # Ignored folders (node_modules, dist) 
├── README.md           # Project documentation 
├── dist/               # Generated JavaScript output 
└── src/                # TypeScript source files 
    ├── models/         # Event, user, and registration classes 
    ├── pages/          # Additional HTML pages if needed 
    └── main.ts         # Root TypeScript entry point 