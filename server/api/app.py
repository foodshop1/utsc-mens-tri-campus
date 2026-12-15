import os
import threading
import time

from flask import Flask, jsonify
from flask_cors import CORS
from helpers.cookie import login
from helpers.fetchStats import TEAM_ID, fetch_player_stats_html, parse_player_stats

app = Flask(__name__)

# Sites allowed to call this API from a browser. Set ALLOWED_ORIGIN to the Vercel URL on Render.
CORS(app, origins=[os.getenv("ALLOWED_ORIGIN", "http://localhost:5173")])

# Keep stats in memory so most requests don't log in to IMLeagues again
CACHE_SECONDS = 10 * 60
cache = {"players": None, "fetched_at": 0.0}
cache_lock = threading.Lock()


def get_players():
  with cache_lock:
    is_fresh = time.time() - cache["fetched_at"] < CACHE_SECONDS
    if cache["players"] is None or not is_fresh:
      try:
        session = login()
        html = fetch_player_stats_html(TEAM_ID, session)
        cache["players"] = parse_player_stats(html)
        cache["fetched_at"] = time.time()
      except Exception:
        if cache["players"] is None:
          raise
        app.logger.exception("Refresh failed, serving cached stats")
    return cache["players"]


@app.get("/stats")
def fetchData():
  return jsonify(get_players())

#test
if __name__ == "__main__":
  app.run(debug=True, port=8000)
