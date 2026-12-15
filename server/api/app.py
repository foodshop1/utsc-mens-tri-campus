from flask import Flask, jsonify
from helpers.cookie import login
from helpers.fetchStats import TEAM_ID, fetch_player_stats_html, parse_player_stats

app = Flask(__name__)

@app.get("/stats")
def fetchData():
  session = login()
  html = fetch_player_stats_html(TEAM_ID, session)
  return jsonify(parse_player_stats(html))


if __name__ == "__main__":
  app.run(debug=True, port=8000)
