# InternTrack — Your Internship Search, Organised.

**InternTrack** is a MERN-stack internship application tracking dashboard designed to help students and fresh graduates organise, manage, and monitor their internship applications in one place.

The application provides a centralised workspace to track application statuses, manage interview schedules, record follow-up dates, and maintain personal career information.

---

## 1. Features and Functionality

### Dashboard
- Overview of total internship applications.
- Summary of applications in progress.
- Interview and offer statistics.
- Recent application activity.

### Application Management
- Create, view, edit, and delete internship applications.
- Store company names, job titles, categories, locations, and work modes.
- Record application dates and application links.
- Add personal notes to applications.
- Manage application statuses:
  - Applied
  - Under Review
  - Interview
  - Offer
  - Rejected
  - Withdrawn

### Search and Filtering
- Search applications by company name or job title.
- Filter applications by status.

### Interview Tracking
- Record interview dates.
- View applications with scheduled interviews.
- Keep interview-related information organised.

### Follow-up Tracking
- Assign follow-up dates to applications.
- Preserve follow-up information when editing application records.

### Student Profile
- Maintain personal and academic information.
- Record skills, interests, and target roles.
- Specify preferred work modes and locations.

### Settings
- Switch between dark and light themes.
- Configure the default application status.
- Set preferred work mode.
- Configure interview and follow-up reminder preferences.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build tool |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling and validation |
| JavaScript | Application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Git | Version control |
| GitHub | Source code hosting |
| Postman | API testing |
| Code0 | AI-assisted development and code review |

---

## 3. Application Architecture

InternTrack follows a **client-server architecture** using the MERN stack.

### Frontend
The React frontend provides the user interface and communicates with the backend through HTTP requests using the Fetch API.

### Backend
The Node.js and Express.js backend exposes REST API endpoints for application and profile management.

### Database
MongoDB Atlas stores application and profile information. Mongoose is used for database schemas, validation, and database operations.

### Architecture Overview

```text
             USER
               |
               v
       REACT FRONTEND
          (Vite)
               |
          Fetch API
               |
               v
       EXPRESS REST API
          (Node.js)
               |
            Mongoose
               |
               v
          MONGODB
           ATLAS
```

### Project Structure

```text
InternTrack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   └── ApplicationForm.jsx
│       ├── pages/
│       │   ├── Applications.jsx
│       │   ├── Interviews.jsx
│       │   ├── Profile.jsx
│       │   └── Settings.jsx
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Application.js
│   │   └── Profile.js
│   ├── routes/
│   │   ├── applications.js
│   │   └── profile.js
│   ├── server.js
│   └── .env
│
├── documentation/
│   ├── screenshots/
│   ├── code0-evidence/
│   └── code0-issues-faced.md
│
├── .env.example
├── .gitignore
└── README.md
```

---

## 4. Setup and Installation

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Git
- MongoDB Atlas account
- Visual Studio Code or another code editor

### Step 1: Clone the repository

```bash
git clone https://github.com/samy1410/InternTrack.git
cd InternTrack
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

### Step 3: Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### Step 4: Start the backend

From the `server` directory, run:

```bash
npm run dev
```

The backend should start at:

`http://localhost:5001`

### Step 5: Install frontend dependencies

Open a second terminal and navigate to the frontend:

```bash
cd client
npm install
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

Both the frontend and backend must be running for the application to work.

---

## 5. API Endpoints

Base URL: `http://localhost:5001`

### Application Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications/:id` | Retrieve an application by ID |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/applications/stats` | Retrieve dashboard statistics |

Filtering example:

```text
GET /api/applications?status=Applied
```

### Profile Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profile` | Retrieve student profile |
| PUT | `/api/profile` | Update student profile |

### Health Check

```text
GET /api/health
```

---

## 6. Screenshots and Demonstration

Screenshots of the completed application and its functionality will be available in the `documentation/screenshots/` directory.

### Application Dashboard
<!-- Add dashboard screenshot here -->

### Application Management
<!-- Add applications screenshot here -->

### Interview Tracking
<!-- Add interviews screenshot here -->

### Student Profile
<!-- Add profile screenshot here -->

### Settings and Themes
<!-- Add settings screenshot here -->

A demonstration video or GIF can also be added here.

---

## 7. AI-Assisted Development Experience — Code0

Code0 was used as an AI-assisted development tool during selected stages of InternTrack's development.

The objective was not to rely entirely on AI-generated code, but to use AI assistance to explore implementation approaches, review existing code, investigate bugs, and identify potential improvements.

I independently implemented and tested application functionality, verified API responses through Postman, checked database persistence, and evaluated AI-generated suggestions before accepting changes.

Code0 was used as a development assistant, while understanding, testing, and validating the resulting implementation remained an important part of the development process.

### Specific Code0-Assisted Development Activities

#### 1. Backend Architecture Review
- Used Code0 to inspect the backend architecture and identify potential improvements.
- Reviewed Express routes, database configuration, and application models.
- Independently verified backend connectivity and API behaviour.

#### 2. Profile Feature Analysis and Implementation
- Used Code0 to examine the profile feature and identify implementation requirements.
- Used AI assistance during the development of profile functionality.
- Independently tested profile retrieval, editing, and database persistence.

#### 3. Profile Bug Investigation
- Used Code0 to investigate issues encountered during profile development.
- Examined suggested explanations and compared them against the actual implementation.
- Tested the corrected implementation to verify that profile information could be saved and retrieved.

#### 4. Application Functionality Review and Debugging
- Used Code0 to review selected frontend and backend functionality.
- Evaluated suggestions related to application deletion, state updates, and error handling.
- Independently tested deletion and verified that dashboard statistics and application lists refreshed correctly.

#### 5. Final Project Review
- Used Code0 to perform a review of the completed application.
- Requested feedback on architecture, validation, security, error handling, and assignment requirements.
- Compared its findings against the actual implementation and manually tested functionality.
- Identified potential improvements without automatically accepting every suggested change.

---

## 8. Testing and Validation

The application was tested through a combination of manual testing and API testing.

Testing included:

- Backend health-check verification.
- Application creation and retrieval.
- Application updates and deletion.
- Required-field validation.
- Invalid application ID handling.
- Invalid application status validation.
- Application search and filtering.
- Dashboard statistics verification.
- Interview and follow-up date persistence.
- Profile creation, editing, and persistence.
- Settings persistence and theme switching.
- Responsive layout testing across desktop, tablet, and mobile screen sizes.

Postman was used to test REST API endpoints, while MongoDB Compass was used to inspect database records.

---

## 9. Current Scope and Future Improvements

InternTrack is currently developed as a single-user MVP.

### Current Limitations
- User authentication and multi-user authorisation are not implemented.
- Reminder preferences are configurable, but automatic notification delivery is not implemented.
- Additional security hardening is required before production deployment.

### Potential Future Improvements
- User authentication and individual user workspaces.
- Automated interview and follow-up reminders.
- Advanced application analytics and visualisations.
- Improved API security and production deployment.
- Additional dashboard customisation.

---

## Conclusion

InternTrack was developed as a hands-on project to explore full-stack development using the MERN stack.

The project provided practical experience with React, REST API development, MongoDB integration, CRUD operations, application architecture, debugging, API testing, Git version control, and AI-assisted software development.

**Built to make internship tracking simpler, more organised, and easier to manage.**
