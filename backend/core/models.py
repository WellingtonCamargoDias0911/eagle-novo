from django.contrib.auth.models import AbstractUser, BaseUserManager
from django.db import models

class UserManager(BaseUserManager):
    """ 
    Ensina o Django a criar usuários usando e-mail no lugar de username.
    """

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('O e-mail é obrigatório.')
        user = self.model(email=self.normalize_email(email), **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', User.Role.GESTOR)
        return self.create_user(email, password, **extra_fields)

class User(AbstractUser):
    class Role(models.TextChoices):
        GESTOR = 'GESTOR', 'Gestor'
        ASSESSOR = 'ASSESSOR', 'Assessor'
        BACKOFFICE = 'BACKOFFICE', 'Backoffice'

    username = None
    first_name = None
    last_name = None
    email = models.EmailField('e-mail', unique=True)
    nome_completo = models.CharField('nome completo', max_length=255)
    role = models.CharField('papel', max_length=20, choices=Role.choices, default=Role.ASSESSOR)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['nome_completo']

    objects = UserManager()

    class Meta:
        ordering = ['nome_completo']

    def __str__(self):
        return self.nome_completo

