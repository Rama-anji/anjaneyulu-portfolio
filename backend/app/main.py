from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from .rules import get_fixed_answer

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # you can restrict later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health():
    return {"status": "Backend running successfully"}

FALLBACK_REPLY = (
    "I'm Anjaneyulu Ravi's AI assistant. You can ask me about his skills, "
    "projects, experience, services, or how to get in touch."
)


@app.websocket("/ws/chat")
async def chat(ws: WebSocket):
    await ws.accept()
    print("WebSocket connected")

    try:
        while True:
            data = await ws.receive_json()
            user_message = data.get("message", "").strip()

            if not user_message:
                continue

            response = get_fixed_answer(user_message) or FALLBACK_REPLY

            await ws.send_json({
                "reply": response
            })

    except WebSocketDisconnect:
        print("Client disconnected")
