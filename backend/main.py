from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
from Controller import network_controller

from router.internship_router import router as internship_router
from router.project_router import router as project_router
from router.job_router import router as job_router

from router.competition_router import router as CompetitionRouter

from router.hackathon_router import router as HackathonRouter
from router.Ideology_router import router as ideology_router
# from router.profile_router import router as profile_router
from router.funding_router import router as funding_router
from router.Grants_router import router as grants_router
# --- ADDED: Course Router Import ---
from router.course_router import router as course_router

# --- Database Collections ---
from configration import form_collection, collection, hackathon_collection
from configration import form_collection, collection, hackathon_collection


app = FastAPI(title="Akshaya Thulir Unified Backend")

# -------------------- CORS Configuration --------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------- Common Helper --------------------
def student_helper(student) -> dict:
    if not student:
        return None
    student["id"] = str(student.get("_id"))
    if "_id" in student:
        del student["_id"]
    return student

# -------------------- Root & Health Check --------------------
@app.get("/")
def read_root():
    return {"message": "Akshaya Thulir Combined Backend is running on FormDB!"}

# -------------------- Friend's Routers --------------------
app.include_router(internship_router)
app.include_router(project_router)
app.include_router(job_router)

# -------------------- Your Routers --------------------
app.include_router(HackathonRouter, prefix="/api", tags=["Hackathons"])
app.include_router(CompetitionRouter, prefix="/api", tags=["Competitions"])
app.include_router(ideology_router, prefix="/api", tags=["Ideology"])
# app.include_router(profile_router, prefix="/api", tags=["Profile"])
app.include_router(funding_router, prefix="/api", tags=["Funding"])
app.include_router(grants_router, prefix="/api/grants", tags=["Grants"])

app.include_router(course_router, prefix="/api/courses", tags=["Courses"])

# -------------------- Student Profile Routes --------------------
@app.post("/submit", tags=["Student Profile"])
async def save_or_update_student(student_data: dict = Body(...)):
    email = student_data.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required")

    data_to_save = {k: v for k, v in student_data.items() if k != "id"}

    await form_collection.update_one(
    {"email": email},
    {"$set": data_to_save},
    upsert=True
   )
    return {"status": "success", "message": f"Record for {email} processed."}

@app.get("/user/{email}", tags=["Student Profile"])
async def get_student(email: str):
    student = await form_collection.find_one({"email": email})
    if student:
        return student_helper(student)
    raise HTTPException(status_code=404, detail="Student not found")

@app.delete("/user/{email}", tags=["Student Profile"])
async def delete_student(email: str):
    result = await form_collection.delete_one({"email": email})
    if result.deleted_count > 0:
        return {"status": "success", "message": "Student record deleted successfully"}
    raise HTTPException(status_code=404, detail="Record not found")

# -------------------- Hackathons Route --------------------
@app.get("/hackathons", tags=["Hackathons"])
async def get_hackathons():
    hack_list = []
    async for item in hackathon_collection.find({}):
        item["_id"] = str(item["_id"])
        hack_list.append(item)
    return hack_list


# -------------------- Network Routes --------------------
@app.get("/network/students", tags=["Network"])
def get_network():
    return network_controller.get_network_students()

@app.get("/portal/items", tags=["Network"])
def get_items():
    return network_controller.get_all_items()

@app.get("/portal/items/{item_id}", tags=["Network"])
def get_item_detail(item_id: str):
    return network_controller.get_item_by_id(item_id)

@app.post("/portal/items/{item_id}/register", tags=["Network"])
def register_for_item(item_id: str, data: dict = Body(...)):
    return network_controller.register_for_item(item_id, data.get("studentEmail"))

@app.get("/mentors", tags=["Network"])
def get_mentors():
    return network_controller.get_all_mentors()

@app.post("/mentors/book", tags=["Network"])
def book_mentor(booking_data: dict = Body(...)):
    return network_controller.book_mentor(booking_data)
    

# -------------------- Run Server --------------------
if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
