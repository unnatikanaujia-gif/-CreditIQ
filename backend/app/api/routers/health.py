from fastapi import APIRouter

router = APIRouter()


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "CreditIQ",
        "message": "CreditIQ backend is running successfully"
    }