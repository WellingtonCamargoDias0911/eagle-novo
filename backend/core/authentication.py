from rest_framework.authentication import CSRFCheck
from rest_framework.exceptions import PermissionDenied
from rest_framework_simplejwt.authentication import JWTAuthentication

def exigir_csrf(request):
    """ Recusa POST, PUT, PATCH e DELETE sem o token CSRF. """
    verificador = CSRFCheck(lambda req: None)
    verificador.process_request(request)
    motivo = verificador.process_view(request, None, (), {})
    if motivo:
        raise PermissionDenied(f'CSRF inválido: {motivo}')

class CookieJWTAuthentication(JWTAuthentication):
    def authenticate(self, request):
        token_bruto = request.COOKIES.get('access_token')
        if not token_bruto:
            return None
        token = self.get_validated_token(token_bruto)
        usuario = self.get_user(token)
        exigir_csrf(request)
        return usuario, token