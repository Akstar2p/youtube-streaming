📺 YouTube Streaming Backend
A Node.js + MySQL backend that fetches and stores the latest YouTube videos using the YouTube Data API v3.
Includes Dockerized setup for easy deployment.
________________________________________
🚀 Features
•	Fetches latest videos from YouTube API (via scheduled job).
•	Stores results in MySQL (Dockerized).
•	Provides APIs to:
    o	List stored videos
    o	Search videos by title/description
•	Handles API key rotation (uses multiple keys from .env).
•	Stops fetching when all API keys are exhausted (but read/search APIs continue to work).
________________________________________

🛠️ Prerequisites
•	Install Docker Desktop and ensure it’s running.
•	Clone this repository.

________________________________________

⚙️ Setup
1. Create .env file
In the root of the project, create a file named .env with:

PORT=5000
DB_HOST=db
DB_PORT=3306
DB_NAME=youtube_db
DB_USER=appuser
DB_PASSWORD=apppass
YT_API_KEYS=YOUR_API_KEY_1,YOUR_API_KEY_2
NODE_ENV=development
MYSQL_ROOT_PASSWORD=rootpassword


👉 Replace YOUR_API_KEY_1,YOUR_API_KEY_2 with your own YouTube API keys (comma-separated).
________________________________________

2. Start the containers
Run in project root:

"docker compose up --build"

This will:
•	Start a MySQL container (db)
•	Start the backend container (backend)
•	Create the database + tables automatically

________________________________________

3. Verify the backend

Open http://localhost:5000 → you should see a response like:

"YouTube Backend API is running"
________________________________________

🔍 Verifying Database Inserts

You can check if videos are being stored in MySQL in two ways:

Option A: Using APIs

•	List stored videos:
    •	GET http://localhost:5000/api/videos
•	Search by keyword:
    •	GET http://localhost:5000/api/videos/search?q=football

Option B: Directly in MySQL

1.	Open a new terminal (anywhere)
    Run this to enter the MySQL container:

        "docker exec -it yt_streaming_backend-db-1 mysql -u appuser -papppass youtube_db"

3.	Run SQL queries inside MySQL prompt::
	    
        "SELECT COUNT(*) FROM Videos;
	    SELECT * FROM Videos LIMIT 5;"

→ This will confirm that fetched videos are being inserted.

________________________________________

⚠️ API Key Quota Handling

•	The backend rotates through multiple API keys when quota is exceeded.
•	If all keys are exhausted, the fetch job automatically stops.
•	You will still be able to access stored data via the APIs.

Adding new API keys
1.	Stop the backend:
	    "docker compose down"
2.	Edit .env and add your new key(s) in YT_API_KEYS.
3.	Restart:
    	"docker compose up --build"
________________________________________

📝 Notes :
•	No need to install MySQL locally — everything runs in Docker.
•	Database credentials inside Docker:
    o	Host: db
    o	Port: 3306
    o	User: appuser
    o	Pass: apppass
    o	DB: youtube_db
•	To stop containers:
    •	"docker compose down"
________________________________________

✅ Summary

Run once:
    "docker compose up --build"
Then:
•	Backend runs at: http://localhost:5000
•	APIs:
    o	/api/videos → list
    o	/api/videos/search?q=yourkeyword → search
•	MySQL database accessible via Docker.
