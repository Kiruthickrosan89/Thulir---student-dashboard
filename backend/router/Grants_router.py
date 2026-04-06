# router/Grants_router.py
# ─────────────────────────────────────────────────────────────────────────────
# Mount this in your main app (app.py / main.py):
#   from router.Grants_router import router as grants_router
#   app.include_router(grants_router, prefix="/api/grants", tags=["Grants"])
# ─────────────────────────────────────────────────────────────────────────────

# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# from typing import Optional, List
# from datetime import datetime
# from pymongo import MongoClient # REMOVED (using configuration)
# import os
# import traceback
# from configration import ideology_collection as ideologies_col, grants_col

# router = APIRouter()


# # ── Request / Response Schemas ───────────────────────────────────────────────

# class ApplyGrantRequest(BaseModel):
#     problem_id:      str
#     amount:          str
#     grant_title:     Optional[str] = ""
#     grant_category:  Optional[str] = ""
#     grant_deadline:  Optional[str] = ""
#     grant_location:  Optional[str] = ""
#     grant_tags:      Optional[List[str]] = []


# # ── POST /api/grants/apply ───────────────────────────────────────────────────
# # 1. Receives problem_id + amount + grant details from frontend
# # 2. Searches ideologies collection where token_id == problem_id
# # 3. Saves everything (+ matched ideology) into grants collection
# # 4. Returns the saved document

# @router.post("/apply")
# async def apply_grant(payload: ApplyGrantRequest):
#     try:
#         if not payload.problem_id.strip() or not payload.amount.strip():
#             raise HTTPException(status_code=400, detail="problem_id and amount are required.")

#         # ── Find matching ideology by token_id ──────────────────────────────
#         matched_ideology = await ideologies_col.find_one(
#             {"token_id": payload.problem_id.strip()},
#             {"_id": 0}
#         )
#         if not matched_ideology:
#             matched_ideology = await ideologies_col.find_one(
#                 {"problem_id": payload.problem_id.strip()},
#                 {"_id": 0}
#             )

#         # ── Build and insert grant document ─────────────────────────────────
#         grant_doc = {
#             "problem_id":      payload.problem_id.strip(),
#             "amount":          payload.amount.strip(),
#             "grant_title":     payload.grant_title,
#             "grant_category":  payload.grant_category,
#             "grant_deadline":  payload.grant_deadline,
#             "grant_location":  payload.grant_location,
#             "grant_tags":      payload.grant_tags,
#             "ideology":        matched_ideology,
#             "applied_at":      datetime.utcnow().isoformat(),
#         }

#         result = await grants_col.insert_one(grant_doc)

#         return {
#             "success": True,
#             "message": (
#                 "Application submitted and ideology matched successfully."
#                 if matched_ideology
#                 else "Application submitted. No matching ideology found for the given Problem ID."
#             ),
#             "ideology_matched": matched_ideology is not None,
#             "inserted_id": str(result.inserted_id),
#         }

#     except HTTPException:
#         raise
#     except Exception as e:
#         traceback.print_exc()   # full error printed in your FastAPI terminal
#         raise HTTPException(status_code=500, detail=str(e))


# # ── GET /api/grants/applied ──────────────────────────────────────────────────

# @router.get("/applied")
# def get_applied_grants(): # Removed 'async'
#     try:
#         # In pymongo, we just call find() and convert to a list directly
#         cursor = grants_col.find({}, {"_id": 0}).sort("applied_at", -1).limit(100)
#         grants = list(cursor) 
        
#         return {"success": True, "grants": grants}
#     except Exception as e:
#         return {"success": False, "message": str(e)}


from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import traceback
from configration import ideology_collection as ideologies_col, grants_col

router = APIRouter()

# ── Request Schema ───────────────────────────────────────────────────────────
class ApplyGrantRequest(BaseModel):
    problem_id:      str
    amount:          str
    grant_title:     Optional[str] = ""
    grant_category:  Optional[str] = ""
    grant_deadline:  Optional[str] = ""
    grant_location:  Optional[str] = ""
    grant_tags:      Optional[List[str]] = []

# ── POST /api/grants/apply ───────────────────────────────────────────────────
@router.post("/apply")
def apply_grant(payload: ApplyGrantRequest): # 1. REMOVED 'async'
    try:
        if not payload.problem_id.strip() or not payload.amount.strip():
            raise HTTPException(status_code=400, detail="problem_id and amount are required.")

        # ── Find matching ideology (REMOVED 'await') ──────────────────────────
        # We check token_id (e.g., GEN1) to link the grant to your ideology
        matched_ideology = ideologies_col.find_one(
            {"token_id": payload.problem_id.strip()},
            {"_id": 0}
        )
        
        # Fallback check
        if not matched_ideology:
            matched_ideology = ideologies_col.find_one(
                {"problem_id": payload.problem_id.strip()},
                {"_id": 0}
            )

        # ── Build grant document ─────────────────────────────────────────────
        grant_doc = {
            "problem_id":      payload.problem_id.strip(),
            "amount":          payload.amount.strip(),
            "grant_title":     payload.grant_title,
            "grant_category":  payload.grant_category,
            "grant_deadline":  payload.grant_deadline,
            "grant_location":  payload.grant_location,
            "grant_tags":      payload.grant_tags,
            "ideology":        matched_ideology, # Links the full ideology data here
            "applied_at":      datetime.utcnow().isoformat(),
        }

        # ── Insert (REMOVED 'await') ─────────────────────────────────────────
        result = grants_col.insert_one(grant_doc)

        return {
            "success": True,
            "message": (
                "Application submitted and ideology matched successfully."
                if matched_ideology
                else "Application submitted. No matching ideology found for the given Problem ID."
            ),
            "ideology_matched": matched_ideology is not None,
            "inserted_id": str(result.inserted_id),
        }

    except HTTPException:
        raise
    except Exception as e:
        traceback.print_exc() 
        raise HTTPException(status_code=500, detail=str(e))

# ── GET /api/grants/applied ──────────────────────────────────────────────────
@router.get("/applied")
def get_applied_grants():
    try:
        # Standard PyMongo: find -> sort -> limit -> list()
        cursor = grants_col.find({}, {"_id": 0}).sort("applied_at", -1).limit(100)
        grants = list(cursor) 
        
        return {"success": True, "grants": grants}
    except Exception as e:
        return {"success": False, "message": str(e)}