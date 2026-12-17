from django.contrib import admin 
from django.urls import path
from core.views import LoginView, LogoutView, MeView, RefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/token/', LoginView.as_view(), name='login'),
    path('api/auth/me/', MeView.as_view(), name='me'),
    path('api/auth/logout/', LogoutView.as_view(), name='logout'),
    path('api/auth/token/refresh/', RefreshView.as_view(), name='refresh'),
]