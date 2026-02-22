from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from core.logger import setup_logger
from core.responses import success_response
from routes import risk
from routes import forecast
from routes import inventory
from routes import stockout
from routes import optimization
from routes import analyze
from routes import trends
from routes import insights

logger = setup_logger("smart_scm")

app = FastAPI(title="SMART-SCM API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(risk.router, prefix="/api/v1")
app.include_router(forecast.router, prefix="/api/v1")
app.include_router(inventory.router, prefix="/api/v1")
app.include_router(stockout.router, prefix="/api/v1")
app.include_router(optimization.router, prefix="/api/v1")
app.include_router(analyze.router, prefix="/api/v1")
app.include_router(trends.router, prefix="/api/v1")
app.include_router(insights.router, prefix="/api/v1")

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """Handles missing or flawed payload requirements properly via structural envelope."""
    return JSONResponse(
        status_code=400,
        content={
            "status": "error",
            "error_code": "VALIDATION_ERROR",
            "details": str(exc)
        }
    )

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}")
    return JSONResponse(
        status_code=500,
        content={
            "status": "error",
            "error_code": "INTERNAL_SERVER_ERROR",
            "details": str(exc)
        }
    )

@app.get("/health")
def health_check():
    logger.info("Health check endpoint called")
    return success_response({"status": "healthy"})
