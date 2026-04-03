from django.contrib.auth.models import AbstractUser
from django.db import models

class CustomUser(AbstractUser):
    ROLE_CHOICES = (
        ('admin', 'Admin'),
        ('teacher', 'Teacher'),
        ('student', 'Student'),
    )
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    phone = models.CharField(max_length=15, blank=True, null=True)
    teacher_profile = models.OneToOneField(
        'core.Teacher', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='user_profile'
    )
    group = models.ForeignKey(
        'core.Group',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='students'
    )

    def __str__(self):
        return f"{self.username} ({self.role})"