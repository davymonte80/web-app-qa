import requests
from django.conf import settings
from requests.exceptions import RequestException
import logging

logger = logging.getLogger(__name__)

class JSONPlaceholderService:
    def __init__(self):
        self.base_url = settings.JSON_PLACEHOLDER_BASE_URL
        self.timeout = 30

    def _make_request(self, endpoint, params=None):
        try:
            url = f"{self.base_url}/{endpoint}"
            response = requests.get(url, params=params, timeout=self.timeout)
            response.raise_for_status()
            return response.json()
        except RequestException as e:
            logger.error(f"Error fetching data from {url}: {str(e)}")
            raise

    def get_users(self):
        return self._make_request('users')

    def get_user(self, user_id):
        return self._make_request(f'users/{user_id}')

    def get_albums(self, user_id=None):
        endpoint = 'albums'
        params = {'userId': user_id} if user_id else None
        return self._make_request(endpoint, params)

    def get_album(self, album_id):
        return self._make_request(f'albums/{album_id}')

    def get_photos(self, album_id=None):
        endpoint = 'photos'
        params = {'albumId': album_id} if album_id else None
        return self._make_request(endpoint, params)

    def get_photo(self, photo_id):
        return self._make_request(f'photos/{photo_id}')

    def search_albums(self, title):
        albums = self._make_request('albums')
        return [album for album in albums if title.lower() in album['title'].lower()]

    def search_photos(self, title):
        photos = self._make_request('photos')
        return [photo for photo in photos if title.lower() in photo['title'].lower()]

json_placeholder_service = JSONPlaceholderService()