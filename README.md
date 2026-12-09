# Mini Online Test App (MERN)

Online Test App built using MongoDB, Express.js, React and Node.js.

## Live Links

**Live App:** https://mini-online-test-app-mu.vercel.app

**Backend API:** https://mini-test-backend-ed6w.onrender.com

**GitHub:** https://github.com/ramteketrupti2604-creator/mini-online-test-app

## Demo Login

**Admin Login:**
- Email: admin@test.com
- Password: admin123

**Student Login:**
- Email: ruchi@123gmail.com
- Password: 123456

You can also create a new account using Signup.

## Features

1. **Auth:** Signup / Login with Email and Password, Passwords hashed with bcrypt, JWT Authentication
2. **Test:** 10 MCQs loaded from Database, One Question per Screen, Next / Previous, Question Panel showing Answered and Unanswered questions
3. **Timer:** 10-Minute Countdown with Auto-Submit, Timer does not reset on Refresh or Browser Reopen, saved in localStorage
4. **Result:** Score, Right and Wrong Answers, Correct Answers shown only after Submit
5. **History:** Past Attempts with Score, Date and Time Taken
6. **Admin:** Add, Edit and Delete Questions

## Security

- Correct Answers are not visible anywhere before submitting, including Developer Tools. API sends only Questions and Options before submit.
- A test cannot be submitted twice. Checked on Backend.
- Mobile Responsive, works well on Mobile.

## Tech Stack

- **Frontend:** React + Vite, Axios, React Router
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt
- **Deployment:** Vercel (Frontend), Render (Backend)

## Setup Steps - Run Locally

**1. Clone Repo:**
```bash
git clone https://github.com/ramteketrupti2604-creator/mini-online-test-app.git
cd mini-online-test-app

*2. Backend:*
cd backend
npm install

Create `backend/.env`:
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
PORT=5000
npm start

*3. Frontend:*
cd frontend
npm install
npm run dev
Frontend will run on: `http://localhost:5173`

## Project Structure
mini-online-test-app/
├── backend/ - Express API, Models, Routes
├── frontend/ - React App (Dashboard, Test, Result)
