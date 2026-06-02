from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from DataBase.DB_create import login_user, reg_user


app = FastAPI()

# Настройка CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/login")
async def submit_data(request: Request):
    try:
        data = await request.json()

        login = data.get("login")
        password = data.get("password")

        if not login or not password:
            raise HTTPException(status_code=400,
                                detail="Логин и пароль обязательны")

        print(f"Attempting login: {login}")
        result = login_user(login, password)
        print(f"Result: {result}")
        return result
    except Exception as e:
        print(f"Error in submit_data: {e}")
        raise HTTPException(status_code=500,
                            detail="Internal server error")

    return login_user(login, password)


@app.post("/register")
async def reg_data(request: Request):
    try:
        data = await request.json()

        login = data.get("login")
        password = data.get("password")
        username = data.get("username")
        if not login or not password or not username:
            raise HTTPException(status_code=400,
                                detail="Логин, имя и пароль обязательны")

        result = reg_user(login, password, username)
        print(result)
        return result
    except Exception as e:
        print(f"Error in submit_data: {e}")
        raise HTTPException(status_code=500,
                            detail="Internal server error")
