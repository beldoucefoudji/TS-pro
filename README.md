# Saint jean EventPro - TypeScript Web Application

## 1. Project Presentation
 This application is a mini web platform developed for the end-of-semester project at Institut Saint Jean. It is designed to manage institutional events, allowing users to browse, view details, and register for various activities such as conferences , sport, workshopsand others.

**Functional Goals:**
* Provide a centralized interface for event creation and discovery.
* Ensure data integrity using Object-Oriented Programming (OOP) principles.
* Manage registration constraints such as date validity and seat capacity.

**Tech used:**
**Language:** TypeScript (Strictly no plain JavaScript).
**UI:** Functional HTML5 and CSS3 (No frameworks like React or Angular).
**Storage:** In-memory structured arrays (No external database).


## 2. Implemented Features
| Feature | Status |
| :--- | :--- |
| Create events (Title, Desc, Date, Location, Category, Capacity)  | OK |
| Display full event list  | OK |
| Filter events (by category / date)  | OK |
| Event detail page  | OK |
| User registration (Full name, Institutional email)  | ok|
| Duplicate registration protection  | missing|
| Capacity  control  | OK |
| **Bonus:** Responsive design / Dark mode |  OK  |



## 3. project structure
The project follows the mandatory modular architecture:

```text
web-app/
├── htmlpages/
     └──welcome.html
      └──admin.html
       └──login.html
        └──signup.html
         └──student.html          # Main UI entry point 
├── styles/
│   └── welcome.css        # Complete CSS styling
    └──admin.css
    └──login.css
    └──signup.css
    └──student.css 
├── tsconfig.json       # TypeScript compilation settings 
├── package.json        # Project metadata and npm scripts 
├── .gitignore          # Ignored folders (node_modules, dist) 
├── README.md           # Project documentation 
├── dist/               # Generated JavaScript output 
└── src/                # TypeScript source files 
    ├── models/  
        └── main.ts       # Event, user, and registration classes 
    ├── pages/           # Additional HTML pages if needed 
     |     
     └──admin.ts
     └──login.ts
     └──signup.ts
     └──student.ts        # Root TypeScript entry point 
     ## 4. installation & execution
npm install 
npm run build 
 use Live Server 
 ## 5. How to Use the Application 
 ● How to create an event :
 in my  web app the create event part is done by the admin and to do this the admin should fill a form . that is;
 Title
 Description(give the main goals of the activity)
 Date
 Location
 Category(i.e sport,conference, workshop or athers)
 then finally click on the publish event button

● How to filter/search 
the filtering is done by category and date that is when the user enter the category and date, only the events having the information given by the user are highlighted.

● How to register as a user 
 For the user to register, he should just click on the "register now " button  and it automatically signal that registration done successfully.
 Also the view registered button can be seen by the admin(i.e the names) 
● What happens when an event is full :
 when the event is full a message appear saying " error: registration failed; event full" .


 ## 6. Screenshots 
 * Home page (event list) :![home](src/pages/images/home.png)
  Event detail page :
  Registration form :![reg](src\pages\images\registration.PNG)
 ##7. Conclusion & Limitations

 This project successfully demonstrated the application of Object-Oriented Programming (OOP) using TypeScript to manage a real-world event scenario. By organizing the code into distinct modules and classes , the application maintains a clean separation of responsibilities as required by the academic guidelines. One of the primary technical challenges was managing data integrity—such as preventing duplicate registrations and enforcing capacity limits using only in-memory arrays without a persistent database.
 However, the project has certain limitations based on the mandatory constraints. Since external databases and frameworks were strictly prohibited, all data is volatile and resets upon page refresh. Additionally, the lack of a backend means that user authentication is simulated rather than secure. Overall, the project fulfills the core objective of building a functional, structured TypeScript web application.

 ##8. Author Information 
 FULL NAME: FOUDJI FOUETE BELDOUCE
 St ID : 09 
EMAIL: beldouce.foudji@saintjean.org
