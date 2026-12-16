from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    ordering = ['nome_completo']
    list_display = ['nome_completo', 'email', 'role', 'is_active']
    search_fields = ['nome_completo', 'email']
    fieldsets = [
        (None, {'fields': ['email', 'password']}),
        ('Dados', {'fields': ['nome_completo', 'role']}),
        ('Acesso', {'fields': ['is_active', 'is_staff', 'is_superuser']}),
    ]
    add_fieldsets = [
        (None, {'fields': ['email', 'nome_completo', 'role', 'password1', 'password2']}),
    ]
