# 🐾 Petly – Pet Adoption Platform

A simple web app to browse pets, create an account, and send adoption requests.

## Features

- Browse available pets (dogs and cats)
- Register and log in (passwords are hashed with Argon2)
- Send an adoption request for a pet
- Add new pets to the list

## Tech Stack

| Part      | Technology                        |
|-----------|-----------------------------------|
| Frontend  | HTML, CSS, JavaScript (Nginx)     |
| Backend   | Python, FastAPI                   |
| Database  | MongoDB                           |
| Deployment| Docker & Docker Compose          |

## Project Structure

```
pet-adoption/
├── backend/
│   ├── main.py            # FastAPI app (API routes)
│   ├── requirements.txt   # Python dependencies
│   └── dockerfile
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── dockerfile
├── docker-compose.yml     # Runs MongoDB + backend + frontend
└── pets.json              # Sample pets data
```

## Getting Started

**Requirements:** [Docker](https://www.docker.com/) installed.

```bash
# 1. Go to the project folder
cd pet-adoption

# 2. Build and start everything
docker compose up --build
```

Then open:

- **App:** http://localhost:5500
- **API:** http://localhost:8000
- **API docs (Swagger):** http://localhost:8000/docs

To stop: `docker compose down`

## Load Sample Pets (optional)

The app starts with an empty database. To add the pets from `pets.json`:

```bash
python -c "import json,requests; [requests.post('http://localhost:8000/pets', json=p) for p in json.load(open('pets.json'))]"
```

(Requires `pip install requests`.)

## API Endpoints

| Method | Endpoint      | Description                  |
|--------|---------------|------------------------------|
| GET    | `/`           | Welcome message              |
| GET    | `/pets`       | List all pets                |
| POST   | `/pets`       | Add a new pet                |
| GET    | `/adoptions`  | List adoption requests       |
| POST   | `/adoptions`  | Submit an adoption request   |
| POST   | `/users`      | Register a new user          |
| POST   | `/login`      | Log in                       |

## Notes

- The frontend must run on port `5500` (CORS is configured for it).
- Data is saved in a Docker volume (`pet_mongodb_data`), so it persists between restarts.
