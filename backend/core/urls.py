from django.urls import path
from api.views import RegisterView, UserView, AlbumView, PhotoView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/users/', UserView.as_view()),
    path('api/albums/', AlbumView.as_view()),
    path('api/photos/', PhotoView.as_view()),
]