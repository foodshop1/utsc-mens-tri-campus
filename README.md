# utsc-mens-tri-campus

```
client/   React + Vite frontend (static site)
server/   Python (Flask) backend + IMLeagues stats scraper
  api/    server code
  data/   generated data (player_stats.csv)
```

## Client

```sh
cd client
npm install
npm run dev
```

## Server

```sh
cd server
python -m venv venv
venv\Scripts\activate        # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python api/fetch_player_stats.py
```

`IMLEAGUES_COOKIE` must be set in the environment (see `server/.env`).
