import requests
import os
from dotenv import load_dotenv

# Load server/.env (one folder up from this file) into the environment
load_dotenv(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".env"))

def login():
  
  EMAIL = os.getenv("EMAIL")
  PASS = os.getenv("PASSWORD")
  URL = "https://www.imleagues.com/Services/AjaxRequestHandlerWithWritableSession.ashx?class=imLeagues.Web.Members.Services.BO.Account.LoginBO&method=Login&paramType=imLeagues.Internal.API.VO.Input.LoginInSchoolVO&urlReferrer=%2Fspa%2Faccount%2Flogin"
  
  if not EMAIL:
    print("EMAIL not provided")
  if not PASS:
    print ("PASSWORD not provided")
  
  session = requests.Session() or session

  payload = {
    "email": EMAIL,
    "password": PASS,
    "schoolId": "",
    "redirectUtlString": "",
    "forMadness": 0,
    "forAdminSite": False,
  }
  
  header = {
    "User-Agent": "Mozilla/5.0",
    "Content-Type": "application/json",
    "Accept": "application/json, text/plain, */*",
    "Referer": "https://www.imleagues.com/login",
  }
  try:
    request = session.post(URL, json=payload, headers=header, timeout=15)    
  except requests.exceptions.HTTPError as err:
    print(f"API ERROR: {err.response.status_code}: {err.response.text}")
  except requests.exceptions.RequestException as err:
   print(f"Connection failed: {err}")
   
   
  print(request.json()["data"]["authorization"]["accessToken"])
  result = request.json()
  
  if result.get("code") != 0:
    raise RuntimeError(f"Login failed: {result.get('message')}")

  return session
   
if __name__ == "__main__":
    login()
  

  
  
