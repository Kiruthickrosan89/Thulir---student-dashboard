from configration import db, parttimejob_collection, form_collection

async def get_all_jobs_logic():
   
   jobs = []

   async for doc in parttimejob_collection.find():
      doc["_id"] = str(doc["_id"])
      del doc["_id"] 
      jobs.append(doc)

   return jobs

async def  submit_job_proposal_logic(data):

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

    collection_name = f"{company_name}_job_application"

    company_collection = db[collection_name]

    new_app = await company_collection.insert_one(application_dict)

    return {
        "status": "success",
        "message": "Proposal submitted successfully",
        "id": str(new_app.inserted_id)
    }
