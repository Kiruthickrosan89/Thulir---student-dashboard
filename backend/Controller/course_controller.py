import datetime
from motor.motor_asyncio import AsyncIOMotorClient
# Change 'model' to 'models'
from models.course_model import CourseApplication

client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client.student_dashboard

async def save_course_application(application: CourseApplication):
    clean_org = application.organization.strip()
    clean_course = application.courseTitle.strip()   
    course_collection_name = f"{clean_org}_{clean_course}"

    user_collection_name = f"{application.email.strip()}_courses"

    entry = application.dict()
    entry["appliedDate"] = datetime.datetime.now().strftime("%d/%m/%Y")

    await db[course_collection_name].insert_one(entry.copy())
    result = await db[user_collection_name].insert_one(entry)
    
    return str(result.inserted_id), course_collection_name

async def get_all_applications(organization: str, course_title: str):
    collection_name = f"{organization.strip()}_{course_title.strip()}"
    dynamic_collection = db[collection_name]
    
    applications = []
    async for app in dynamic_collection.find():
        app["_id"] = str(app["_id"])
        applications.append(app)
    return applications

async def get_user_applications(email: str):
    user_collection_name = f"{email.strip()}_courses"
    user_apps = []

    async for app in db[user_collection_name].find():
        app["_id"] = str(app["_id"])
        user_apps.append(app)
            
    return user_apps