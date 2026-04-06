# from fastapi import APIRouter, HTTPException, Query
# from model.Ideology_model import IdeologySchema
# from database import ideology_collection, format_doc
# from typing import Optional

# router = APIRouter(tags=["Ideology"])

# @router.post("/register-ideology")
# async def register_ideology(data: IdeologySchema):
#     ideology_data = data.dict(by_alias=True)
#     try:
#         result = await ideology_collection.insert_one(ideology_data)
#         return {
#             "status": "success",
#             "message": "Ideology registered successfully",
#             "id": str(result.inserted_id)
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

# @router.get("/my-ideologies")
# async def get_ideologies(email: Optional[str] = None):
#     query = {"email": email} if email else {}
    
#     ideologies = []
#     async for item in ideology_collection.find(query).sort("submitted_at", -1):
#         ideologies.append(format_doc(item))
#     return ideologies


# from fastapi import APIRouter, HTTPException
# from models.Ideology_model import IdeologySchema
# from configration import ideology_collection, db, format_doc # Ensure 'db' (the database object) is imported
# from typing import Optional
# from datetime import datetime

# router = APIRouter(tags=["Ideology"])

# # Mapping your frontend domains to 3-letter codes
# DOMAIN_CODES = {
#     'Urban Planning & GIS': 'URB',
#     'Construction Tech': 'CON',
#     'Transportation & Logistics': 'TRA',
#     'AI & Machine Learning': 'AIM',
#     'Cybersecurity': 'CYB',
#     'Cloud Computing': 'CLD',
#     'Blockchain & Web3': 'BLK',
#     'Data Science & Analytics': 'DAT',
#     'AR/VR/Metaverse': 'AVR',
#     'Quantum Computing': 'QNT',
#     'Healthcare & MedTech': 'MED',
#     'Biotechnology': 'BIO',
#     'Mental Health & Wellness': 'MHW',
#     'Pharmaceuticals': 'PHR',
#     'Clean Energy & Renewables': 'CLR',
#     'Electric Vehicles (EV)': 'EVT',
#     'Environmental Sustainability': 'ENV',
#     'Water Management': 'WTR',
#     'AgriTech & Smart Farming': 'AGR',
#     'Food Technology': 'FOO',
#     'Supply Chain Management': 'SCM',
#     'FinTech': 'FIN',
#     'E-commerce': 'ECM',
#     'EdTech (Education)': 'EDT',
#     'Marketing Tech (AdTech)': 'MAR',
#     'IoT & Robotics': 'IOT',
#     'Aerospace & Drones': 'AER',
#     'Industrial Automation (Industry 4.0)': 'IND',
#     'DeepTech': 'DEP',
#     'Social Impact': 'SOC',
#     'Media & Entertainment': 'MED',
#     'LegalTech': 'LEG',
#     'Fashion & Chic Tech': 'FAS'
# }

# @router.post("/register-ideology")
# async def register_ideology(data: IdeologySchema):
#     # 1. Get the prefix code (default to 'GEN' if not found)
#     prefix = DOMAIN_CODES.get(data.domain, 'GEN')
    
#     try:
#         # 2. Atomic Increment in counter_ideas_domains collection
#         # This finds the document with _id: prefix, and increments 'seq' by 1.
#         # upsert=True creates the document if it doesn't exist yet.
#         counter = await db["counter_ideas_domains"].find_one_and_update(
#             {"_id": prefix},
#             {"$inc": {"seq": 1}},
#             upsert=True,
#             return_document=True
#         )
        
#         # 3. Generate the unique token (e.g., URB1)
#         new_token = f"{prefix}{counter['seq']}"
        
#         # 4. Inject token into data and convert to dict
#         ideology_data = data.dict(by_alias=True)
#         ideology_data["token_id"] = new_token
#         ideology_data["submitted_at"] = datetime.now()
        
#         # 5. Save to the main ideologies collection
#         result = await ideology_collection.insert_one(ideology_data)
        
#         return {
#             "status": "success",
#             "token_id": new_token,
#             "id": str(result.inserted_id)
#         }
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=f"Registration failed: {str(e)}")

# @router.get("/my-ideologies")
# async def get_ideologies(email: Optional[str] = None):
#     query = {"email": email} if email else {}
#     ideologies = []
#     async for item in ideology_collection.find(query).sort("submitted_at", -1):
#         ideologies.append(format_doc(item))
#     return ideologies

from fastapi import APIRouter, HTTPException
from models.Ideology_model import IdeologySchema
# Make sure the spelling matches your file (configration vs configuration)
from configration import ideology_collection, db, format_doc 
from typing import Optional
from datetime import datetime

router = APIRouter(tags=["Ideology"])

DOMAIN_CODES = {
    'Urban Planning & GIS': 'URB',
    'Construction Tech': 'CON',
    # ... (keep all your other domain codes here)
}

@router.post("/register-ideology")
def register_ideology(data: IdeologySchema): # Removed 'async'
    prefix = DOMAIN_CODES.get(data.domain, 'GEN')
    
    try:
        # Removed 'await' - using sync find_one_and_update
        counter = db["counter_ideas_domains"].find_one_and_update(
            {"_id": prefix},
            {"$inc": {"seq": 1}},
            upsert=True,
            return_document=True
        )
        
        new_token = f"{prefix}{counter['seq']}"
        
        # Convert Pydantic model to dict
        ideology_data = data.dict(by_alias=True)
        ideology_data["token_id"] = new_token
        ideology_data["submitted_at"] = datetime.now()
        
        # Removed 'await' - using sync insert_one
        result = ideology_collection.insert_one(ideology_data)
        
        return {
            "status": "success",
            "token_id": new_token,
            "id": str(result.inserted_id)
        }
    except Exception as e:
        # This will now catch errors properly
        raise HTTPException(status_code=500, detail=f"Registration failed: {str(e)}")

@router.get("/my-ideologies")
def get_ideologies(email: Optional[str] = None): # Removed 'async'
    query = {"email": email} if email else {}
    
    # Removed 'async for' - using standard list comprehension
    cursor = ideology_collection.find(query).sort("submitted_at", -1)
    ideologies = [format_doc(item) for item in cursor]
    
    return ideologies