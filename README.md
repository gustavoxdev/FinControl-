# FinControl

FinControl is a financial dashboard built with React, Vite, Node.js, and Express.

The project was designed as a portfolio piece focused on:

- financial dashboard UI
- transaction CRUD
- responsive layout
- summary cards and chart
- frontend and backend integration

## Features

- list transactions
- create transactions
- edit transactions
- delete transactions
- financial summary cards
- income vs. expense chart
- responsive interface for desktop and mobile

## Tech Stack

- React
- Vite
- Express
- Recharts

## Running Locally

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run server
```

Start the frontend:

```bash
npm run dev
```

Frontend:

```bash
http://localhost:5173
```

Backend:

```bash
http://localhost:3002
```

## Project Structure

```text
src/
  components/
  data/
  pages/
  services/
  styles/
  utils/
server/
```

## Notes

- transaction data is currently stored in memory on the backend
- this means data resets whenever the server restarts

## Next Improvements

- persistent database storage
- filters by type and date
- better form validation feedback
- deploy frontend and backend
