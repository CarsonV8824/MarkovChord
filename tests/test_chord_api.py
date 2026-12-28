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

def test_blank_chord():
    response = requests.post(
        f"{BASE_URL}/api/chords/generate",
        json={"chord": []},
    )
    assert response.status_code == 400
    data = response.json()
    assert data["error"] =='Chord must be a non-empty array of strings'

def test_invalid_chord_format():
    response = requests.post(
        f"{BASE_URL}/api/chords/generate",
        json={"chord": ["c", "gm"]},
    )
    assert response.status_code == 400
    data = response.json()
    assert data["error"] == "chord are not in the right format! refer to the valid chord list"

def test_get_all_chords():
    response = requests.get(f"{BASE_URL}/api/chords/allChords")
    
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data["allChords"], list)
    test_data = list(set(data["allChords"]))
    assert len(test_data) == len(data["allChords"])

def test_custom_chords_generate_should_block():
    response = requests.post(
        f"{BASE_URL}/api/chords/customGenerate",
        json={
            "chord": ["C", "G", "A", "F"],
            "chordList": "C G A F Emin A F#dim G Gdim"
        },
    )
    assert response.status_code != 200
    data = response.json()
    assert data.get("error")

def test_chord_prob():
    response = requests.post(
        f"{BASE_URL}/api/chords/probabilities",
        json={
            "chord": ["C", "G", "A", "F"],
            "chordList": "C G A F Emin A F#dim G Gdim"
        },
    )
    data = response.json()
    assert response.status_code == 200
    assert isinstance(data["probabilities"], object)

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


    