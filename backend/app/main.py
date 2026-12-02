
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routers import health

app = FastAPI(
    title="CreditIQ API",
    description="Explainable AI Platform for Intelligent Credit Risk Assessment",
    version="1.0.0"
)

# Allow our Next.js frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routes
app.include_router(health.router)


@app.get("/")
def root():
    return {
        "application": "CreditIQ",
        "message": "Welcome to CreditIQ API",
        "status": "running"
    }
