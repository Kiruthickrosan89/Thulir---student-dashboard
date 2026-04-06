from configration import db, project_collection, form_collection

async def get_all_projects_logic():
   
   projects = []

   async for doc in project_collection.find():
      doc["_id"] = str(doc["_id"])
      del doc["_id"] 
      projects.append(doc)

   return projects


async def submit_project_logic(data):

    application_dict = data.model_dump()

    email = application_dict.get("email")

    profile = await form_collection.find_one({"email": email})

    if not profile:
        return {
            "status": "error",
            "message": "User profile not found"
        }

    first_name = profile.get("firstName")
    last_name = profile.get("lastName")

    application_dict["firstName"] = first_name
    application_dict["lastName"] = last_name

    company_name = application_dict.get("company").replace(" ", "")

    collection_name = f"{company_name}_project_application"
    secondcollection=f"{email.replace(' ', '')}_project_application"

    company_collection = db[collection_name]
    company_user_collection=db[secondcollection]
    profile1 = await company_collection.find_one({"email": email})

    if  profile1:
        return {
            "status": "error",
            "message": "User already found"
        }


    new_app = await company_collection.insert_one(application_dict)
    new_app_second = await company_user_collection.insert_one(application_dict)

    return {
        "status": "success",
        "message": "Proposal submitted successfully",
        "id": str(new_app.inserted_id)
    }

async def get_user_project_applications(email: str):

    applications = []

    collections = await db.list_collection_names()

    for name in collections:
        if name.endswith("_project_application"):

            collection = db[name]

            async for doc in collection.find({"email": email}):
                doc["id"] = str(doc["_id"])
                del doc["_id"]
                applications.append(doc)

    return applications
    
