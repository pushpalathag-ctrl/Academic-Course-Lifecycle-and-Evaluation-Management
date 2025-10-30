def success(payload=None, message="Success"):
    return {"status": "success", "message": message, "data": payload}

def error(message="Error", code=400):
    return {"status": "error", "message": message}, code
