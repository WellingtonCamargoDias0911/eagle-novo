from django.conf import settings
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import UserSerializer
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.exceptions import TokenError, InvalidToken
from rest_framework_simplejwt.tokens import RefreshToken
from django.middleware.csrf import get_token


def definir_cookies(response, access, refresh):
    """Grava os tokens em cookies que o JavaScript não consegue ler."""
    opcoes = {'httponly': True, 'secure': not settings.DEBUG, 'samesite': 'Lax'}
    response.set_cookie(
        'access_token',
        access,
        max_age=int(settings.SIMPLE_JWT['ACCESS_TOKEN_LIFETIME'].total_seconds()), **opcoes,
    )
    response.set_cookie(
        'refresh_token',
        refresh,
        max_age=int(settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME'].total_seconds()), path='/api/auth/', **opcoes,
    )

class LoginView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        access = response.data.pop('access')
        refresh = response.data.pop('refresh')
        definir_cookies(response, access, refresh)
        response.data['mensagem'] = 'Login realizado.'
        get_token(request) # envia o cookie csrftoken
        return response

class MeView(APIView):
    def get(self, request):
        return Response(UserSerializer(request.user).data)

class LogoutView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        refresh = request.COOKIES.get('refresh_token')
        if refresh:
            try:
                RefreshToken(refresh).blacklist()
            except TokenError:
                pass # Já expirado ou cancelado
        response = Response({'mensagem': 'Logout realizado.'})
        response.delete_cookie('access_token', samesite='Lax')
        response.delete_cookie('refresh_token', path='/api/auth/', samesite='Lax')
        return response

class RefreshView(TokenRefreshView):
    def post(self, request, *args, **kwargs):
        refresh = request.COOKIES.get('refresh_token')
        if not refresh:
            raise InvalidToken('Sessão expirada.')

        serializer = self.get_serializer(data={'refresh': refresh})
        try:
            serializer.is_valid(raise_exception=True)
        except TokenError as erro:
            raise InvalidToken(erro.args[0])

        response = Response({'mensagem': 'Sessão renovada.'})
        definir_cookies(
            response,
            serializer.validated_data['access'],
            serializer.validated_data['refresh'],
        )
        return response