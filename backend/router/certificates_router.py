from fastapi import APIRouter, HTTPException, status
from typing import List
from model.certificates_model import CertificateModel, CertificateResponse
from controller.certificates_controller import (
    get_certificates_by_email,
    create_certificate,
    delete_certificate,
)

router = APIRouter(
    prefix="/api/certificates",
    tags=["Certificates"],
)


@router.get("/{user_email}", response_model=List[CertificateResponse])
def fetch_certificates(user_email: str):
    """
    Called by frontend: axios.get(`http://localhost:8000/api/certificates/${formattedEmail}`)
    Returns list of certificate dicts → each becomes an UnifiedCertificateCard.
    """
    certificates = get_certificates_by_email(user_email)
    return certificates


@router.post("/", response_model=CertificateResponse, status_code=status.HTTP_201_CREATED)
def add_certificate(data: CertificateModel):
    """
    Insert a certificate into MongoDB.
    After insert, a GET to /{user_email} will return it and the frontend renders a new card.

    Body example:
    {
        "user_email": "student@example.com",
        "title": "Python for Data Science",
        "date": "2024-03-10",
        "type": "Course",
        "org": "Coursera"
    }
    """
    created = create_certificate(data)
    return created


@router.delete("/{certificate_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_certificate(certificate_id: str):
    """Delete a certificate by its MongoDB _id. Card disappears on next frontend fetch."""
    success = delete_certificate(certificate_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Certificate with id '{certificate_id}' not found."
        )