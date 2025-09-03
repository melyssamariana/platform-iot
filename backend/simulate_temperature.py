import requests
import time
import random

DEVICE_ID = "0d8b28df-c4e4-40e8-91df-9aa4e1e84750"
API_URL = "http://localhost:3001/device-data"

while True:
    temp = round(random.uniform(18.0, 30.0), 2)
    payload = {
        "device": {"id": DEVICE_ID},
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "data": {
            "temperature": temp
        }
    }
    try:
        resp = requests.post(API_URL, json=payload)
        print(f"Enviado: {payload} | Status: {resp.status_code}")
    except Exception as e:
        print(f"Erro ao enviar: {e}")
    time.sleep(2)
