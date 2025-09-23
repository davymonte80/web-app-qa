from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
import requests

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        if not username or not password:
            return Response({'error': 'Username and password are required'}, status=400)
        if User.objects.filter(username=username).exists():
            return Response({'error': 'Username already exists'}, status=400)
        user = User.objects.create(
            username=username,
            password=make_password(password)  # Hash the password
        )
        return Response({'message': 'User registered successfully', 'id': user.id}, status=201)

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