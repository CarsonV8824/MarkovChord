import requests

BASE_URL = "http://localhost:3000"

def test_generate_chords():
    response = requests.post(
        f"{BASE_URL}/api/chords/generate",
        json={"chord": ["C", "G", "A", "F"]},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["input"] == ["C", "G", "A", "F"]
    assert isinstance(data["generated"], str)

def test_get_all_chords():
    response = requests.get(f"{BASE_URL}/api/chords/allChords")
    
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data["allChords"], list)
    test_data = list(set(data["allChords"]))
    assert len(test_data) == len(data["allChords"])

def test_rate_limit_generate_chords():
    response = None
    for _ in range(200):
        response = requests.post(
            f"{BASE_URL}/api/chords/generate",
            json={"chord": ["C", "G", "A", "F"]},
        )
    if isinstance(response, requests.Response):
        assert response.json()["error"] == 'Too many requests. Try again later.'
    else:
        assert False

def test_rate_limit_get_all_chords():
    response = None
    for _ in range(6):
        response = requests.get(f"{BASE_URL}/api/chords/allChords")
    if isinstance(response, requests.Response):
        assert response.json()["error"] == 'Too many requests. Try again later.'
    else:
        assert False