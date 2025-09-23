import requests
import pytest

BASE_URL = 'https://jsonplaceholder.typicode.com'

def test_get_users():
    """Test GET /users endpoint"""
    response = requests.get(f'{BASE_URL}/users')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert 'id' in data[0]
    assert 'name' in data[0]
    assert 'email' in data[0]

def test_get_user_by_id():
    """Test GET /users/{id} endpoint"""
    response = requests.get(f'{BASE_URL}/users/1')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, dict)
    assert data['id'] == 1
    assert 'name' in data
    assert 'email' in data

def test_get_albums():
    """Test GET /albums endpoint"""
    response = requests.get(f'{BASE_URL}/albums')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert 'id' in data[0]
    assert 'title' in data[0]
    assert 'userId' in data[0]

def test_get_album_by_id():
    """Test GET /albums/{id} endpoint"""
    response = requests.get(f'{BASE_URL}/albums/1')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, dict)
    assert data['id'] == 1
    assert 'title' in data
    assert 'userId' in data

def test_get_photos():
    """Test GET /photos endpoint"""
    response = requests.get(f'{BASE_URL}/photos')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0
    assert 'id' in data[0]
    assert 'title' in data[0]
    assert 'url' in data[0]
    assert 'thumbnailUrl' in data[0]

def test_get_photo_by_id():
    """Test GET /photos/{id} endpoint"""
    response = requests.get(f'{BASE_URL}/photos/1')
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, dict)
    assert data['id'] == 1
    assert 'title' in data
    assert 'url' in data
    assert 'thumbnailUrl' in data

def test_invalid_user_id():
    """Test GET /users/{invalid_id} endpoint"""
    response = requests.get(f'{BASE_URL}/users/999999')
    assert response.status_code == 404

def test_invalid_album_id():
    """Test GET /albums/{invalid_id} endpoint"""
    response = requests.get(f'{BASE_URL}/albums/999999')
    assert response.status_code == 404

def test_invalid_photo_id():
    """Test GET /photos/{invalid_id} endpoint"""
    response = requests.get(f'{BASE_URL}/photos/999999')
    assert response.status_code == 404

def test_response_time():
    """Test response time for endpoints"""
    endpoints = ['/users', '/albums', '/photos']
    for endpoint in endpoints:
        response = requests.get(f'{BASE_URL}{endpoint}')
        assert response.elapsed.total_seconds() < 5  # Response should be under 5 seconds

def test_data_structure_consistency():
    """Test that data structure is consistent across endpoints"""
    users_response = requests.get(f'{BASE_URL}/users')
    albums_response = requests.get(f'{BASE_URL}/albums')
    photos_response = requests.get(f'{BASE_URL}/photos')

    assert users_response.status_code == 200
    assert albums_response.status_code == 200
    assert photos_response.status_code == 200

    users_data = users_response.json()
    albums_data = albums_response.json()
    photos_data = photos_response.json()

    # Check that all items have required fields
    for user in users_data:
        assert 'id' in user
        assert 'name' in user
        assert 'email' in user

    for album in albums_data:
        assert 'id' in album
        assert 'title' in album
        assert 'userId' in album

    for photo in photos_data:
        assert 'id' in photo
        assert 'title' in photo
        assert 'url' in photo
        assert 'thumbnailUrl' in photo
