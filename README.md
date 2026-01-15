# VendorCredit Loan Application

A simple loan application system built with React, Firebase Authentication, Firestore, and .NET Web API.

## Tech Stack
- Frontend: React (Vite + TypeScript + Tailwind CSS)
- Authentication: Firebase Auth (Email/Password)
- Backend: .NET Web API
- Database: Firestore

## Features
- User Sign Up & Sign In (Firebase Auth)
- Apply for a loan
- View loan history for the logged-in user
- Secure backend endpoints using Firebase ID tokens

## Project Structure
## Setup Instructions

### 1. Firebase Setup
- Create a Firebase project
- Enable Email/Password authentication
- Create Firestore database
- Generate a Firebase service account key

### 2. Backend Setup (.NET)
cd backend
dotnet restore
dotnet run

Set the following:

GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccount.json
FIREBASE_PROJECT_ID=vendorcredit-loan

Backend runs on:http://localhost:5214

## Frontend Setup (React)
cd frontend
npm install
npm run dev


## Create .env based on .env.example and fill in Firebase config values.

Frontend runs on:http://localhost:5173

## NOTES
Firestore composite index is required for querying loans by user and creation date.

Authentication is enforced on backend endpoints using Firebase ID tokens.
