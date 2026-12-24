# InternTrack

**Your internship search, organised.**

InternTrack is a MERN-stack web application designed to help students and fresh graduates manage their internship applications in one place. It allows users to track application statuses, organise interview details, manage follow-up dates, and maintain their professional profile.

## 1. Features and Functionality

- **Dashboard:** View application statistics, including total applications, applications in progress, interviews, offers, and recent applications.
- **Application Management:** Add, view, edit, and delete internship applications.
- **Application Status Tracking:** Track applications through Applied, Under Review, Interview, Offer, Rejected, and Withdrawn statuses.
- **Search and Filtering:** Search applications by company name or job title and filter them by status.
- **Interview Tracking:** View applications with scheduled interviews and their interview dates.
- **Follow-up Dates:** Add and manage follow-up dates for applications.
- **Student Profile:** Save personal, educational, career preference, and skills information.
- **Settings:** Configure default application status, preferred work mode, reminder preferences, and appearance.
- **Dark and Light Mode:** Switch between dark and light themes.
- **Responsive Interface:** Use the application across desktop, tablet, and mobile screen sizes.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | Backend API and routing |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JavaScript | Application logic |
| HTML and CSS | Structure and styling |
| Git and GitHub | Version control and source code hosting |
| Postman | API testing |
| MongoDB Compass | Database inspection |
| Code0 | AI-assisted development and code review |

## 3. Application Architecture

InternTrack follows a client-server architecture.

- **Frontend:** React.js application that handles the user interface, navigation, forms, and API requests.
- **Backend:** Node.js and Express.js server that handles API routes, application logic, and database operations.
- **Database:** MongoDB Atlas stores application and student profile information.
- **Communication:** The frontend communicates with the backend through HTTP requests using the Fetch API.

### Project Structure

```text
InternTrack/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── documentation/
│   ├── screenshots/
│   └── code0_evidence/
│
└── README.md
```

## 4. Setup and Installation

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone https://github.com/samy1410/InternTrack.git
cd InternTrack
```

### Install backend dependencies

```bash
cd server
npm install
```

### Configure environment variables

Create a `.env` file inside the `server` directory.

Add the following:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB placeholder with your own MongoDB Atlas connection string.

**Do not upload your `.env` file or database credentials to GitHub.**

### Install frontend dependencies

Open another terminal:

```bash
cd InternTrack/client
npm install
```

## 5. Running the Application

### Start the backend

From the `server` directory:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5001`

### Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Keep both development servers running while using the application.

## 6. Screenshots and Demonstration

Screenshots of the completed application and its functionality are available in the `documentation/screenshots/` directory.

The screenshots cover:

- Dashboard
- Applications
- Add Application
- Update Application
- Interview Tracking
- Student Profile
- Settings

## 7. AI Development Experience — Code0

Code0 was used as an AI-assisted development tool during the development of InternTrack.

It supported development through code analysis, implementation assistance, debugging, and project reviews.

The development process involved evaluating AI-generated suggestions, reviewing the relevant code, and independently testing functionality before accepting changes.

Code0 was used as a development assistant rather than as a replacement for understanding and verifying the implementation.

## 8. Specific Code0-Assisted Development Tasks

The following are five specific activities where Code0 assisted during development:

**1. Backend Architecture Review**

- Used Code0 to review the existing Express.js backend architecture.
- Asked it to inspect the server configuration, MongoDB connection, application model, and API routes.
- Reviewed its findings concerning validation, error handling, security, and maintainability.
- Independently tested backend endpoints using Postman.

**2. Profile Feature Implementation**

- Used Code0 for assistance during the development of the student profile functionality.
- Reviewed the profile model, backend route, and frontend implementation.
- Verified that profile information could be saved and retrieved.

**3. Profile Setup and Bug Investigation**

- Used Code0 to investigate issues encountered during profile setup and database updates.
- Examined the suggested fixes and the relevant backend code.
- Independently verified profile persistence through the application.

**4. Application Functionality and Delete Feature Testing**

- Used Code0 to review application functionality and assist with the delete feature.
- Examined the implementation and resolved issues involving duplicate declarations and application state.
- Tested deletion through the interface and verified that dashboard statistics refreshed correctly.

**5. Final Code Review**

- Used Code0 to conduct a final read-only review of the project.
- Requested an assessment of project architecture, backend implementation, frontend functionality, and potential issues.
- Cross-checked its findings against the actual implementation and existing tests.
- Identified suggestions that did not match the current working implementation, reinforcing the importance of independently verifying AI-generated feedback.

---

**Repository:** https://github.com/samy1410/InternTrack
