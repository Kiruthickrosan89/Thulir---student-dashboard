

from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import MongoClient

# MongoDB Connection URL
MONGO_URL = "mongodb://localhost:27017"

# Async Client (motor) - for FastAPI async routes
async_client = AsyncIOMotorClient(MONGO_URL)
async_db = async_client["FormDB"]

# Async Collections (friend's)
internship_collection = async_db["internship"]
project_collection = async_db["project"]
parttimejob_collection = async_db["parttimejob"]
form_collection = async_db["FormCollection"]

# Sync Client (pymongo) - for sync routes
client = MongoClient(MONGO_URL)
db = async_db

# Sync Collections (yours)
collection = db["students"]
hackathon_collection = db["hackathons"]
hackathon_application_collection = db["hackathon_applications"]
competition_collection = db["competitions"]

ideology_collection = db["ideologies"]
profile_collection = db["registrations"]
funding_collection = db["funding_requests"]
grants_collection = db["grants"]
grants_col = db["grants"]

# Helper to convert MongoDB _id to string
def format_doc(doc):
    if doc and "_id" in doc:
        doc["_id"] = str(doc["_id"])
    return doc
