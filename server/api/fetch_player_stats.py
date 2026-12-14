import csv
import os
import re
import sys
from flask import Flask

from bs4 import BeautifulSoup

from cookie import login

API_URL = "https://www.imleagues.com/Services/AjaxRequestHandler.ashx"

TEAM_ID = "zzz1541860272350691328"

# CSV lives in server/data/, regardless of where the script is run from
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
CSV_PATH = os.path.normpath(os.path.join(DATA_DIR, "player_stats.csv"))


def fetch_player_stats_html(team_id, session):
    """Call the IMLeagues API with a logged-in session and return the HTML string inside 'data'."""
    params = {
        "class": "imLeagues.Web.Members.Services.BO.Team.HomeBO",
        "method": "LoadPlayerStats",
        "paramType": "imLeagues.Internal.API.VO.Input.TeamInVO",
        "urlReferrer": f"https://www.imleagues.com/spa/team/{team_id}/home",
    }

    payload = {
        "teamId": team_id,
        "clientVersion": "226",
        "isMobileDevice": False,
        "isSSO": False,
        "cachedKey": None,
        "clientType": 0,
    }

    headers = {
        "User-Agent": "Mozilla/5.0",
        "Content-Type": "application/json",
        "Accept": "application/json, text/plain, */*",
        "Referer": params["urlReferrer"],
    }

    # session already carries the logged-in cookie from login()
    response = session.post(API_URL, params=params, json=payload, headers=headers, timeout=15)
    response.raise_for_status()

    result = response.json()
    if result.get("code") != 0:
        raise RuntimeError(f"API returned an error: {result}")

    return result["data"]


def parse_player_stats(html):
    """Turn the HTML table into a list of dictionaries, one per player."""
    soup = BeautifulSoup(html, "html.parser")
    table = soup.find("table", class_="team-player")

    # Column names come from the <th> tags, e.g. "Player", "GP", "MVP"
    columns = [th.get_text(strip=True) for th in table.find("thead").find_all("th")]

    players = []
    for row in table.find("tbody").find_all("tr"):
        cells = row.find_all("td")
        link = cells[0].find("a")

        player = {"Player": cells[0].get_text(strip=True)}

        # Each player link has a unique ID, handy for matching across weeks
        match = re.search(r"player=([0-9a-f]+)", link["href"]) if link else None
        player["PlayerId"] = match.group(1) if match else ""

        for name, cell in zip(columns[1:], cells[1:]):
            player[name] = int(cell.get_text(strip=True))

        players.append(player)

    return players
  



def save_csv(players, filename):
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=players[0].keys())
        writer.writeheader()
        writer.writerows(players)


if __name__ == "__main__":
    team_id = sys.argv[1] if len(sys.argv) > 1 else TEAM_ID

    session = login()
    html = fetch_player_stats_html(team_id, session)
    players = parse_player_stats(html)

    for p in players:
        print(p)


    
    save_csv(players, "player_stats.csv")
    print(f"\nSaved {len(players)} players to player_stats.csv")
    
    