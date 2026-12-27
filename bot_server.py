import os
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

@app.get("/")
async def health():
    return {"status": "ok"}

"/create-invoice"
async def create_invoice(req: InvoiceReq):
    titles = {
        "second_life": "Вторая жизнь",
        "clear_board": "Очистка поля",
        "skin_emerald": "Стиль: Изумруд",
        "skin_cyber": "Стиль: Киберпанк",
        "skin_ruby": "Стиль: Рубин",
        "skin_gold": "Стиль: Золотой слиток",
    }
    link = await bot.create_invoice_link(
        title=titles.get(req.item, "Игровой предмет"),
        description="Покупка в BlockyBlock",
        payload=req.item,
        currency="XTR",
        prices=[LabeledPrice(label="Stars", amount=req.stars)],
    )
    return {"invoice_link": link}
