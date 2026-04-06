from configration import db, internship_collection, form_collection
from datetime import datetime


async def get_all_internships_logic():

    internships = []

    async for doc in internship_collection.find():
        doc["id"] = str(doc["_id"])
        del doc["_id"]
        internships.append(doc)

    return internships

async def submit_internship_application_logic(data):

    application_dict = data.dict()

    email = application_dict.get("email")

    # STEP 1: Fetch student profile
    profile = await form_collection.find_one({"email": email})

    if not profile:
        return {
            "status": "error",
            "message": "User profile not found"
        }

    # STEP 2: Extract name
    first_name = profile.get("firstName")
    last_name = profile.get("lastName")

    # STEP 3: Add them into internship application
    application_dict["firstName"] = first_name
    application_dict["lastName"] = last_name

    # STEP 4: Add submission date
    application_dict["submitted_at"] = datetime.utcnow()

    company_name = application_dict.get("company")

    collection_name = f"{company_name.replace(' ', '')}_internship_application"
    secondcollection=f"{email.replace(' ', '')}_internship_application"

    company_collection = db[collection_name]
    company_user_collection=db[secondcollection]
    profile1 = await company_collection.find_one({"email": email})

    if  profile1:
        return {
            "status": "error",
            "message": "User already found"
        }

    # STEP 5: Insert record
    new_record = await company_collection.insert_one(application_dict)
    new_record_second = await company_user_collection.insert_one(application_dict)
    

    return {
        "status": "success",
        "message": "Internship application submitted successfully",
        "id": str(new_record.inserted_id)
    }
async def get_user_internship_applications(email: str):

    applications = []

    collections = await db.list_collection_names()

    for name in collections:
        if name.endswith("_internship_application"):

            collection = db[name]

            async for doc in collection.find({"email": email}):
                doc["id"] = str(doc["_id"])
                del doc["_id"]
                applications.append(doc)

    return applications