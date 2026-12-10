from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from pydantic import BaseModel
from datetime import datetime
from pwdlib import PasswordHash

password_hash = PasswordHash.recommended()
app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

client = MongoClient("mongodb://mongodb:27017/")
db = client["pet_adoption"]
pets_collection = db["pets"]
class Pet(BaseModel):
    name: str
    type: str
    breed: str
    age: int
    gender: str
    city: str
    description: str
    status: str
    image_url: str
class User(BaseModel):
    name: str
    email: str
    password: str
class LoginUser(BaseModel):
    email: str
    password: str
class Adoption(BaseModel):
    pet_name: str
    user_name: str
    email: str
    phone: str
    message: str
@app.get("/")
def home():
    return {"message": "Welcome to the Pet Adoption API!"}
@app.post("/pets")
def add_pet(pet: Pet):
    pet_data = pet.model_dump()
    pets_collection.insert_one(pet_data)

    return {"message": "Pet added successfully"}
@app.get("/pets")
def get_pets():
    pets = list(pets_collection.find({}, {"_id": 0}))

    return pets
@app.post("/adoptions")
def add_adoption(adoption: Adoption):
    adoption_data = adoption.model_dump()

    db["adoptions"].insert_one(adoption_data)

    return {"message": "Adoption request submitted successfully"}
@app.get("/adoptions")
def get_adoptions():
    adoptions = list(db["adoptions"].find({}, {"_id": 0}))

    return adoptions
@app.post("/users")
def add_user(user: User):
    user_data = user.model_dump()

    user_data["password"] = password_hash.hash(user.password)

    db["users"].insert_one(user_data)

    return {"message": "User registered successfully"}
@app.post("/login")
def login(user: LoginUser):
    existing_user = db["users"].find_one({
        "email": user.email
    })

    if existing_user:
        password_correct = password_hash.verify(
            user.password,
            existing_user["password"]
        )

        if password_correct:
            login_data = {
                "email": user.email,
                "login_time": datetime.now()
            }

            db["login_logs"].insert_one(login_data)

            return {"message": "Login successful"}

    return {"detail": "Invalid email or password."}