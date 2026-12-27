import os, json, threading, urllib.request
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

BOT_TOKEN = os.getenv("BOT_TOKEN", "")
LB_FILE = "/data/leaderboard.json" if os.path.exists("/data") else "leaderboard.json"
API_URL = f"https://api.telegram.org/bot{BOT_TOKEN}/"

TITLES = {
    "second_life": "Вторая жизнь", "clear_board": "Очистка поля",
    "custom_photo": "Своё фото на кубики", "skin_watermelon": "Стиль: Квадратный арбуз",
    "skin_pastel_pink": "Стиль: Пастельный зефир", "skin_pastel_mint": "Стиль: Мятное мороженое",
    "skin_emoji": "Стиль: Смайлики", "skin_emerald": "Стиль: Изумруд",
    "skin_cyber": "Стиль: Киберпанк", "skin_ruby": "Стиль: Рубин",
    "skin_gold": "Стиль: Золотой слиток", "fx_fireworks": "Взрыв: Салют",
    "fx_hearts": "Взрыв: Сердечки", "fx_lightning": "Взрыв: Молнии",
    "fx_blackhole": "Взрыв: Чёрная дыра", "fx_confetti": "Взрыв: Конфетти"
}

def tg_req(method, data):
    req = urllib.request.Request(
        API_URL + method,
        data=json.dumps(data).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req, timeout=10) as res:
        return json.loads(res.read().decode("utf-8"))

def poll_updates():
    offset = 0
    while True:
        try:
            res = tg_req("getUpdates", {"offset": offset, "timeout": 25, "allowed_updates": ["pre_checkout_query"]})
            for upd in res.get("result", []):
                offset = upd["update_id"] + 1
                if "pre_checkout_query" in upd:
                    tg_req("answerPreCheckoutQuery", {"pre_checkout_query_id": upd["pre_checkout_query"]["id"], "ok": True})
        except Exception:
            pass

def load_lb():
    if os.path.exists(LB_FILE):
        try:
            with open(LB_FILE, "r", encoding="utf-8") as f: return json.load(f)
        except Exception: pass
    return []

def save_lb(data):
    try:
        with open(LB_FILE, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False)
    except Exception: pass

class Handler(BaseHTTPRequestHandler):
    def _send(self, code, data):
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode("utf-8"))

    def do_OPTIONS(self): self._send(200, {})

    def do_GET(self):
        if self.path == "/": self._send(200, {"status": "ok"})
        elif self.path == "/leaderboard":
            lb = load_lb()
            lb.sort(key=lambda x: x["score"], reverse=True)
            self._send(200, lb[:50])
        else: self._send(404, {"error": "not found"})

    def do_POST(self):
        length = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(length).decode("utf-8")) if length else {}
        if self.path == "/score":
            score = int(body.get("score", 0))
            if score <= 0: return self._send(200, {"status": "ignored"})
            lb, uid, name, found = load_lb(), str(body.get("user_id", "")), str(body.get("name", "")), False
            for e in lb:
                if e["user_id"] == uid:
                    if score > e["score"]: e["score"] = score
                    e["name"], found = name, True
                    break
            if not found: lb.append({"user_id": uid, "name": name, "score": score})
            lb.sort(key=lambda x: x["score"], reverse=True)
            save_lb(lb[:100])
            self._send(200, {"status": "ok"})
        elif self.path == "/create-invoice":
            item = str(body.get("item") or body.get("itemId") or body.get("id") or "blocky_item")
            stars = int(body.get("stars") or body.get("price") or 1)
            try:
                res = tg_req("createInvoiceLink", {
                    "title": TITLES.get(item, "Игровой предмет"),
                    "description": "Покупка в BlockyBlock",
                    "payload": item,
                    "provider_token": "",
                    "currency": "XTR",
                    "prices": [{"label": "Stars", "amount": stars}]
                })
                self._send(200, {"invoice_link": res.get("result", "")})
            except Exception as err:
                err_text = err.read().decode("utf-8") if hasattr(err, "read") else str(err)
                print("TG_ERROR:", err_text, flush=True)
                self._send(400, {"error": err_text})
        else: self._send(404, {"error": "not found"})

if __name__ == "__main__":
    if BOT_TOKEN:
        threading.Thread(target=poll_updates, daemon=True).start()
    port = int(os.getenv("PORT", 80))
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
