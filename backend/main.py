from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient

app = FastAPI()

origins = ["*"]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["*"], allow_headers=["*"])

client = MongoClient("mongodb://mongo:27017/")
db = client["notesdb"]
collection = db["notes"]

@app.get("/notes")
def get_notes():
    return list(collection.find({}, {"_id": 0}))

@app.post("/notes")
async def add_note(note: Request):
    data = await note.json()
    collection.insert_one(data)
    return {"message": "Note added"}
