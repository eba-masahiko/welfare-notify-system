from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI(title="Welfare Notify System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/notify/{user_id}")
def notify_user(user_id: str):
    with open("mock_data.json", "r", encoding="utf-8") as f:
        users = json.load(f)
    user = next((u for u in users if u["id"] == user_id), None)
    if user and user["eligible"]:
        return {
            "message": f"{user['name']} さんは『{user['eligible_type']}』の支援対象です。",
            "eligible_type": user["eligible_type"]
        }
    else:
        return {"message": "該当する支援はありません。", "eligible_type": None}
