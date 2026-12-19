import requests

import time


start_time = time.time()

BASE_URL = "http://localhost:3000"

response = requests.post(
        f"{BASE_URL}/api/chords/generate",
        json={"chord": ["C", "G", "A", "F"]},
)
data = response.json()
print(data)

response = requests.get(f"{BASE_URL}/api/chords/allChords")
    
data = response.json()
print(data)
end_time = time.time()
print(f"Total time spent: {end_time-start_time}")