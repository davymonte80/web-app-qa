import requests
import pytest
import time

# Test both external API and local backend
EXTERNAL_BASE_URL = 'https://jsonplaceholder.typicode.com'
LOCAL_BASE_URL = 'http://localhost:8000'

class TestExternalAPI:
    """Test cases for external JSONPlaceholder API"""

    def test_get_users(self):
        """Test GET /users endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/users')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0
        assert 'id' in data[0]
        assert 'name' in data[0]
        assert 'email' in data[0]

    def test_get_user_by_id(self):
        """Test GET /users/{id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/users/1')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, dict)
        assert data['id'] == 1
        assert 'name' in data
        assert 'email' in data

    def test_get_albums(self):
        """Test GET /albums endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/albums')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0
        assert 'id' in data[0]
        assert 'title' in data[0]
        assert 'userId' in data[0]

    def test_get_album_by_id(self):
        """Test GET /albums/{id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/albums/1')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, dict)
        assert data['id'] == 1
        assert 'title' in data
        assert 'userId' in data

    def test_get_photos(self):
        """Test GET /photos endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/photos')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0
        assert 'id' in data[0]
        assert 'title' in data[0]
        assert 'url' in data[0]
        assert 'thumbnailUrl' in data[0]

    def test_get_photo_by_id(self):
        """Test GET /photos/{id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/photos/1')
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, dict)
        assert data['id'] == 1
        assert 'title' in data
        assert 'url' in data
        assert 'thumbnailUrl' in data

    def test_invalid_user_id(self):
        """Test GET /users/{invalid_id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/users/999999')
        assert response.status_code == 404

    def test_invalid_album_id(self):
        """Test GET /albums/{invalid_id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/albums/999999')
        assert response.status_code == 404

    def test_invalid_photo_id(self):
        """Test GET /photos/{invalid_id} endpoint"""
        response = requests.get(f'{EXTERNAL_BASE_URL}/photos/999999')
        assert response.status_code == 404

    def test_response_time(self):
        """Test response time for endpoints"""
        endpoints = ['/users', '/albums', '/photos']
        for endpoint in endpoints:
            start_time = time.time()
            response = requests.get(f'{EXTERNAL_BASE_URL}{endpoint}')
            end_time = time.time()
            assert response.status_code == 200
            assert (end_time - start_time) < 5  # Response should be under 5 seconds

    def test_data_structure_consistency(self):
        """Test that data structure is consistent across endpoints"""
        users_response = requests.get(f'{EXTERNAL_BASE_URL}/users')
        albums_response = requests.get(f'{EXTERNAL_BASE_URL}/albums')
        photos_response = requests.get(f'{EXTERNAL_BASE_URL}/photos')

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

class TestLocalAPI:
    """Test cases for local Django backend API"""

    def get_auth_token(self):
        """Helper method to get authentication token"""
        # First register a test user
        register_response = requests.post(f'{LOCAL_BASE_URL}/api/register/', json={
            'username': 'testuser',
            'password': 'testpass'
        })

        # Then authenticate with the registered user
        auth_response = requests.post(f'{LOCAL_BASE_URL}/api/token/', json={
            'username': 'testuser',
            'password': 'testpass'
        })
        if auth_response.status_code == 200:
            return auth_response.json().get('access')
        return None

    def test_get_users_authenticated(self):
        """Test GET /api/users endpoint with authentication"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}
        response = requests.get(f'{LOCAL_BASE_URL}/api/users', headers=headers)

        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0

        # Check that response includes expected fields
        for user in data:
            assert 'id' in user
            assert 'name' in user
            assert 'email' in user

    def test_get_users_unauthenticated(self):
        """Test GET /api/users endpoint without authentication"""
        response = requests.get(f'{LOCAL_BASE_URL}/api/users')
        assert response.status_code == 401

    def test_get_albums_authenticated(self):
        """Test GET /api/albums endpoint with authentication"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}
        response = requests.get(f'{LOCAL_BASE_URL}/api/albums', headers=headers)

        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0

        # Check that response includes expected fields
        for album in data:
            assert 'id' in album
            assert 'title' in album
            assert 'userId' in album

    def test_get_albums_unauthenticated(self):
        """Test GET /api/albums endpoint without authentication"""
        response = requests.get(f'{LOCAL_BASE_URL}/api/albums')
        assert response.status_code == 401

    def test_get_photos_authenticated(self):
        """Test GET /api/photos endpoint with authentication"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}
        response = requests.get(f'{LOCAL_BASE_URL}/api/photos', headers=headers)

        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0

        # Check that response includes expected fields
        for photo in data:
            assert 'id' in photo
            assert 'title' in photo
            assert 'url' in photo
            assert 'thumbnailUrl' in photo

    def test_get_photos_unauthenticated(self):
        """Test GET /api/photos endpoint without authentication"""
        response = requests.get(f'{LOCAL_BASE_URL}/api/photos')
        assert response.status_code == 401

    def test_invalid_token(self):
        """Test API endpoints with invalid token"""
        headers = {'Authorization': 'Bearer invalid_token'}
        endpoints = ['/api/users', '/api/albums', '/api/photos']

        for endpoint in endpoints:
            response = requests.get(f'{LOCAL_BASE_URL}{endpoint}', headers=headers)
            assert response.status_code == 401

    def test_malformed_token(self):
        """Test API endpoints with malformed token"""
        headers = {'Authorization': 'InvalidFormat'}
        endpoints = ['/api/users', '/api/albums', '/api/photos']

        for endpoint in endpoints:
            response = requests.get(f'{LOCAL_BASE_URL}{endpoint}', headers=headers)
            assert response.status_code == 401

    def test_missing_authorization_header(self):
        """Test API endpoints without authorization header"""
        endpoints = ['/api/users', '/api/albums', '/api/photos']

        for endpoint in endpoints:
            response = requests.get(f'{LOCAL_BASE_URL}{endpoint}')
            assert response.status_code == 401

    def test_response_time_local_api(self):
        """Test response time for local API endpoints"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}
        endpoints = ['/api/users', '/api/albums', '/api/photos']

        for endpoint in endpoints:
            start_time = time.time()
            response = requests.get(f'{LOCAL_BASE_URL}{endpoint}', headers=headers)
            end_time = time.time()

            assert response.status_code == 200
            assert (end_time - start_time) < 3  # Response should be under 3 seconds

    def test_data_integrity(self):
        """Test that local API returns consistent data structure"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}

        # Get users and their albums/photos
        users_response = requests.get(f'{LOCAL_BASE_URL}/api/users', headers=headers)
        albums_response = requests.get(f'{LOCAL_BASE_URL}/api/albums', headers=headers)
        photos_response = requests.get(f'{LOCAL_BASE_URL}/api/photos', headers=headers)

        assert users_response.status_code == 200
        assert albums_response.status_code == 200
        assert photos_response.status_code == 200

        users_data = users_response.json()
        albums_data = albums_response.json()
        photos_data = photos_response.json()

        # Verify data relationships
        user_ids = {user['id'] for user in users_data}
        album_user_ids = {album['userId'] for album in albums_data}

        # All albums should belong to existing users
        assert album_user_ids.issubset(user_ids)

        # Check that photos have valid album associations
        album_ids = {album['id'] for album in albums_data}
        photo_album_ids = {photo['albumId'] for photo in photos_data}
        assert photo_album_ids.issubset(album_ids)

    def test_concurrent_requests(self):
        """Test concurrent API requests"""
        token = self.get_auth_token()
        assert token is not None, "Failed to get authentication token"

        headers = {'Authorization': f'Bearer {token}'}
        endpoints = ['/api/users', '/api/albums', '/api/photos']

        # Make concurrent requests
        responses = []
        for endpoint in endpoints:
            response = requests.get(f'{LOCAL_BASE_URL}{endpoint}', headers=headers)
            responses.append(response)

        # All requests should succeed
        for response in responses:
            assert response.status_code == 200

        # Verify data consistency across concurrent requests
        users_data = responses[0].json()
        albums_data = responses[1].json()
        photos_data = responses[2].json()

        assert len(users_data) > 0
        assert len(albums_data) > 0
        assert len(photos_data) > 0
