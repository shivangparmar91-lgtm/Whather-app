# Wathere - Modern Weather Dashboard 🌦️

A complete beginner-friendly full-stack web application built for hackathons. This app allows users to search for real-time weather data, view 5-day forecasts, create accounts, and save their favorite cities.

## Tech Stack
- **Frontend:** HTML, CSS (Vanilla with Glassmorphism), JavaScript
- **Backend:** Node.js + Express.js
- **Database:** MySQL
- **Icons:** Lucide Icons

## Folder Structure
```text
project/
│
├── frontend/
│   ├── index.html       # Public search page
│   ├── login.html       # User login page
│   ├── register.html    # User registration page
│   ├── dashboard.html   # Logged-in user dashboard
│   ├── style.css       # Custom CSS with glassmorphism
│   └── script.js       # Frontend logic & API calls
│
├── backend/
│   ├── server.js        # Entry point for Express server
│   ├── package.json     # Node dependencies
│   ├── .env             # Environment variables (secret)
│   ├── db.js            # MySQL connection setup
│   ├── routes/          # API Route definitions
│   ├── controllers/     # Business logic
│   └── middleware/      # Auth verification
│
└── database.sql         # MySQL Database schema
```

---

## Step-by-Step Setup Guide

### STEP 1 → Install Node.js
If you haven't already, download and install Node.js from [nodejs.org](https://nodejs.org/). This will also install `npm` (Node Package Manager).

### STEP 2 → Install MySQL
Download and install MySQL Server and MySQL Workbench (or use XAMPP/Laragon) from [mysql.com](https://www.mysql.com/).

### STEP 3 → Create Database
1. Open MySQL Workbench or your terminal.
2. Run the queries inside the `database.sql` file to create the database and tables.
   ```sql
   CREATE DATABASE weather_app;
   -- (Run the rest of the queries in database.sql)
   ```

### STEP 4 → Get OpenWeatherMap API Key
1. Go to [OpenWeatherMap](https://openweathermap.org/) and create a free account.
2. Go to the API keys tab and generate a new key.
3. Copy this key; you will need it in Step 6.

### STEP 5 → Install Backend Packages
Open your terminal, navigate to the `backend` folder, and run:
```bash
cd backend
npm install
```
This will install Express, MySQL2, Bcrypt, JWT, and Axios.

### STEP 6 → Setup Environment Variables
1. In the `backend` folder, find the `.env` file.
2. Update the values with your MySQL credentials and your OpenWeatherMap API key:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=weather_app
   JWT_SECRET=any_random_long_string
   OPENWEATHER_API_KEY=your_copied_api_key
   ```

### STEP 7 → Run Backend
In the `backend` folder, run:
```bash
npm run dev
# or simply: node server.js
```
You should see: `Server is running on port 5000` and `Successfully connected to MySQL database`.

### STEP 8 → Run Frontend
Since we are using plain HTML/CSS/JS, you can simply open `frontend/index.html` in your browser.
*Tip: Use the "Live Server" extension in VS Code for the best experience.*

---

## How Frontend Connects to Backend

1. **API URL:** In `frontend/script.js`, there is a constant `API_URL` set to `http://localhost:5000/api`.
2. **Fetch API:** The frontend uses the browser's native `fetch()` function to send requests to the backend.
3. **Authentication:** When a user logs in, the backend generates a **JWT (JSON Web Token)**. The frontend saves this token in `localStorage`.
4. **Protected Routes:** For requests like adding a favorite city, the frontend sends the token in the `Authorization` header. The backend verifies this token before allowing the action.

## Example API Response (Weather)
When the frontend calls `/api/weather/London`, the backend responds with:
```json
{
  "current": {
    "city": "London",
    "temp": 15.4,
    "feels_like": 14.2,
    "humidity": 72,
    "pressure": 1015,
    "wind_speed": 4.1,
    "visibility": 10000,
    "description": "broken clouds",
    "icon": "04d"
  },
  "forecast": [
    {
      "date": "2026-05-10 12:00:00",
      "temp": 18.2,
      "description": "clear sky",
      "icon": "01d"
    }
  ]
}
```

---

## Deployment Guide (Hackathon Ready)

### Frontend (Vercel)
1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com/) and import your repository.
3. Set the **Root Directory** to `frontend`.
4. Click Deploy.
5. *Note:* You will need to change the `API_URL` in `frontend/script.js` to your deployed backend URL.

### Backend (Railway or Render)
1. Create an account on [Railway](https://railway.app/) or [Render](https://render.com/).
2. Connect your GitHub repository.
3. Select the `backend` directory.
4. Add your `.env` variables in the platform's settings dashboard.
5. Deploy!
