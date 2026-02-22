from datetime import datetime, timezone

def success_response(data: dict = None):
    return {
        "status": "success",
        "data": data or {},
        "meta": {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "version": "v1"
        }
    }
