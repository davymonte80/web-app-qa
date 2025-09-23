from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
import requests

class UserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        response = requests.get('https://jsonplaceholder.typicode.com/users')
        return Response(response.json())

class AlbumView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        response = requests.get('https://jsonplaceholder.typicode.com/albums')
        return Response(response.json())

class PhotoView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        response = requests.get('https://jsonplaceholder.typicode.com/photos')
        return Response(response.json())