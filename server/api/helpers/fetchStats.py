import re
import sys
import os

from bs4 import BeautifulSoup

from .cookie import login

API_URL = "https://www.imleagues.com/Services/AjaxRequestHandler.ashx"

TEAM_ID = "zzz1541860272350691328"

# People on the IMLeagues roster who shouldn't show on the site
EXCLUDED_PLAYERS = {"Dilakhshan Ketheesparan", "Coach Kallol", "Charles Alek", "Ron Crozier"}

FALLBACK_CLIENT_VERSION = "228"

def get_client_version(team_id, session):
    """Read the current IMLeagues client build number from the team page."""
    r = session.get(
        f"https://www.imleagues.com/spa/team/{team_id}/home",
        headers={"User-Agent": "Mozilla/5.0"},
        timeout=15,
    )
    m = re.search(r'clientVersion\s*=\s*"(\d+)"', r.text)
    return m.group(1) if m else FALLBACK_CLIENT_VERSION

def fetch_player_stats_html(team_id, session):
    #fetch team data api
    """Call the IMLeagues API with a logged-in session and return the HTML string inside 'data'."""
    params = {
        "class": "imLeagues.Web.Members.Services.BO.Team.HomeBO",
        "method": "LoadPlayerStats",
        "paramType": "imLeagues.Internal.API.VO.Input.TeamInVO",
        "urlReferrer": f"https://www.imleagues.com/spa/team/{team_id}/home",
    }

    payload = {
        "teamId": team_id,
        "clientVersion": get_client_version(team_id, session),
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

        # IMLeagues cuts long names off with a partial tag, e.g. "Conor (TC"
        player = {"Player": cells[0].get_text(strip=True).split("(")[0].strip()}

        # Each player link has a unique ID, handy for matching across weeks
        match = re.search(r"player=([0-9a-f]+)", link["href"]) if link else None
        player["PlayerId"] = match.group(1) if match else ""

        for name, cell in zip(columns[1:], cells[1:]):
            player[name] = int(cell.get_text(strip=True))

        # IMLeagues' points column doesn't add up, so work it out ourselves
        player["P TOT"] = player["G TOT"] + player["A TOT"]
        # Shutouts and MVPs are never updated on IMLeagues
        player.pop("SO TOT", None)
        player.pop("MVP", None)

        if player["Player"] not in EXCLUDED_PLAYERS:
            players.append(player)

    return players
  


if __name__ == "__main__":
    team_id = TEAM_ID

    session = login()
    html = fetch_player_stats_html(team_id, session)
    players = parse_player_stats(html)

    for p in players:
        print(p)


    print(f"\nSaved {len(players)} players to player_stats.csv")
    
    