# InterviewPrep – AI-Powered Interview Preparation Platform

An AI-powered interview preparation platform that helps students and job seekers practice technical, HR, DSA, and other IT-related interviews.

InterviewPrep uses Google Gemini to generate customized interview questions, evaluate candidate responses, assign marks, and provide personalized feedback with explanations of correct answers.

**Live Demo:** https://interview-prep-802.pages.dev/

**Backend:** https://interview-prep-w9ua.onrender.com

**Repository:** https://github.com/Avinash519-chauhan/Interview-Prep

---

## Overview

InterviewPrep is designed to make interview preparation more interactive and accessible through AI-powered assessments.

Administrators provide instructions to generate interviews based on specific subjects, topics, and difficulty levels. Gemini generates interview questions, which students can attempt through the platform.

After submitting their answers, students receive AI-generated evaluations, marks, feedback, and explanations to help them understand their mistakes and improve their preparation.

The platform also maintains interview history and performance information so students can review their previous attempts.

---

## Key Features

### 1. AI-Powered Interview Generation
- Generate interviews using Google Gemini.
- Admin provides instructions for interview creation.
- Generate questions based on specific IT subjects and topics.
- Support different difficulty levels.
- Generate different questions for new interview generations.
- Save generated interviews for future student access.

### 2. AI-Based Answer Evaluation
- Students submit answers through text input.
- Gemini evaluates submitted responses.
- Assigns marks based on answer evaluation.
- Provides feedback and improvement suggestions.
- Explains correct answers when responses are incorrect.

### 3. Multiple Interview Categories
Supports interview preparation across IT-related areas, including:
- Technical Interviews
- Data Structures and Algorithms
- HR Interviews
- Subject-Specific Interviews
- Other IT-related topics

### 4. Student Dashboard
- Access available interviews.
- Search interviews by title or subject.
- Filter interviews according to difficulty.
- View previous interview attempts.
- Monitor interview performance.

### 5. Interview History
- Maintain records of previous interview attempts.
- Review previously attempted interviews.
- Access submitted answers and AI-generated evaluations.

### 6. Performance Analytics
- Track interview preparation progress.
- Review performance information.
- Identify areas requiring improvement.

### 7. Authentication and Authorization
- Student registration and login.
- Email verification.
- JWT-based authentication.
- JWT storage in localStorage.
- Password hashing using bcrypt.
- Role-based authorization for Admin and Student accounts.

### 8. Admin Dashboard
- Create interviews using AI-generated content.
- Provide instructions for interview generation.
- Manage interview preparation categories and topics.
- Make generated interviews available to students.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Routing | React Router |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| AI Integration | Google Gemini |
| AI SDK | @google/genai |
| Deployment | Cloudflare Pages, Render |

---

## Application Architecture

InterviewPrep follows a client-server architecture.

```text
                  React Frontend
                        |
                        |
                  Axios API Calls
                        |
                        v
                 Express Backend
                        |
          +-------------+-------------+
          |             |             |
       User Routes  Interview Routes  AI Routes
          |             |             |
          +-------------+-------------+
                        |
                        v
                  MongoDB Atlas
                        |
                        |
                  Google Gemini
```

### AI Interview Workflow

```text
Admin Instructions
        |
        v
Google Gemini
        |
        v
Interview Generation
        |
        v
Save Interview in MongoDB
        |
        v
Student Selects Interview
        |
        v
Student Submits Answers
        |
        v
Gemini Evaluates Answers
        |
        v
Marks + Feedback + Explanations
        |
        v
Save Attempt History
```

---

## Authentication Flow

1. Students register using the registration form.
2. Passwords are hashed using bcrypt.
3. Email verification is performed.
4. Students log in after completing verification.
5. JWT is used for authentication.
6. The frontend stores the JWT in localStorage.
7. Authorization middleware handles role-based access.

---

## Project Structure

```text
Interview-Prep/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── uploads/
│   │   └── server.js
│   │
│   └── package.json
│
└── README.md
```

---

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Avinash519-chauhan/Interview-Prep.git

cd Interview-Prep
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Use your actual environment variable names and credentials. Never commit `.env` files or expose API keys.

### 3. Start the Backend

```bash
npm run dev
```

The backend will start on the configured port.

### 4. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_BASE_URL=http://localhost:5000
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the local development URL provided by Vite.

---

## Deployment

The application is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Cloudflare Pages |
| Backend | Render |
| Database | MongoDB Atlas |
| AI Service | Google Gemini API |

### Production URLs

**Frontend:**
https://interview-prep-802.pages.dev/

**Backend:**
https://interview-prep-w9ua.onrender.com

The frontend communicates with the backend through the `VITE_BASE_URL` environment variable.

The backend uses `FRONTEND_URL` for CORS configuration.

---

## Future Improvements

Potential improvements for future development:

- Voice-based interview answering.
- Real-time interview simulation.
- More detailed performance analytics.
- Personalized preparation recommendations.
- Expanded interview categories.
- Improved evaluation criteria and scoring consistency.

---

## Developer

**Avinash Chauhan**

GitHub: https://github.com/Avinash519-chauhan

---

*InterviewPrep – Practice smarter, understand your mistakes, and improve your interview readiness with AI.*
