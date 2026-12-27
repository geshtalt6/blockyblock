import os
import json
import asyncio
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from aiogram import Bot, Dispatcher
from aiogram.types import LabeledPrice, PreCheckoutQuery

BOT_TOKEN = os.getenv("BOT_TOKEN", "")
bot = Bot(token=BOT_TOKEN)
dp = Dispatcher()

# Хранение рейтинга в папке /data (чтобы не стирался при перезагрузках)
LEADERBOARD_FILE = "/data/leaderboard.json" if os.path.exists("/data") else "leaderboard.json"

def load_lb():
    if os.path.exists(LEADERBOARD_FILE):
        try:
            with open(LEADERBOARD_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return []

def save_lb(data):
    try:
        with open(LEADERBOARD_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)
    except Exception:
        pass

@dp.pre_checkout_query()
async def pre_checkout(query: PreCheckoutQuery):
    await query.answer(ok=True)

@asynccontextmanager
async def lifespan(app: FastAPI):
    task = asyncio.create_task(dp.start_polling(bot))
    yield
    task.cancel()

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class InvoiceReq(BaseModel):
    item: str
    stars: int

class ScoreReq(BaseModel):
    user_id: str
    name: str
    score: int

@app.get("/")
async def health():
    return {"status": "ok"}

@app.get("/leaderboard")
async def get_leaderboard():
    lb = load_lb()
    lb.sort(key=lambda x: x["score"], reverse=True)
    return lb[:50]

"/score"
async def post_score(req: ScoreReq):
    if req.score <= 0:
        return {"status": "ignored"}
    lb = load_lb()
    found = False
    for entry in lb:
        if entry["user_id"] == req.user_id:
            if req.score > entry["score"]:
                entry["score"] = req.score
            entry["name"] = req.name
            found = True
            break
    if not found:
        lb.append({"user_id": req.user_id, "name": req.name, "score": req.score})
    lb.sort(key=lambda x: x["score"], reverse=True)
    save_lb(lb[:100])
    return {"status": "ok"}

"/create-invoice"
async def create_invoice(req: InvoiceReq):
    titles = {
        "second_life": "Вторая жизнь",
        "clear_board": "Очистка поля",
        "custom_photo": "Своё фото на кубики",
        "skin_watermelon": "Стиль: Квадратный арбуз",
        "skin_pastel_pink": "Стиль: Пастельный зефир",
        "skin_pastel_mint": "Стиль: Мятное мороженое",
        "skin_emoji": "Стиль: Смайлики",
        "skin_emerald": "Стиль: Изумруд",
        "skin_cyber": "Стиль: Киберпанк",
        "skin_ruby": "Стиль: Рубин",
        "skin_gold": "Стиль: Золотой слиток",
        "fx_fireworks": "Взрыв: Салют",
        "fx_hearts": "Взрыв: Сердечки",
        "fx_lightning": "Взрыв: Молнии",
        "fx_blackhole": "Взрыв: Чёрная дыра",
        "fx_confetti": "Взрыв: Конфетти",
    }
    link = await bot.create_invoice_link(
        title=titles.get(req.item, "Игровой предмет"),
        description="Покупка в BlockyBlock",
        payload=req.item,
        currency="XTR",
        prices=[LabeledPrice(label="Stars", amount=req.stars)],
    )
    return {"invoice_link": link}
