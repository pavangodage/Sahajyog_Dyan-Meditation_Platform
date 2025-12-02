from django.db import models
from django.contrib.auth.models import AbstractUser

# ---------------------------
# Custom User Model
# ---------------------------
from django.db import models
from django.contrib.auth.models import AbstractUser, BaseUserManager

# ---------------------------
# Custom User Model
# ---------------------------
class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email must be provided")
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        return self.create_user(email, password, **extra_fields)


class User(AbstractUser):
    username = None
    email = models.EmailField(unique=True)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []

    objects = CustomUserManager()

    def __str__(self):
        return self.email


# ---------------------------
# User Profile
# ---------------------------
class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    phone = models.CharField(max_length=20, null=True, blank=True)

    def __str__(self):
        return self.user.email


# ---------------------------
# Meditation Session Model
# ---------------------------
class MeditationSession(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=200, blank=True, null=True)
    city = models.CharField(max_length=100, blank=True, null=True)
    attendees_count = models.PositiveIntegerField(default=0)
    created_by = models.ForeignKey(User, on_delete=models.CASCADE, related_name="sessions_created")
    attendees = models.ManyToManyField(User, blank=True, related_name="sessions_attending")

    def __str__(self):
        return self.title


# ---------------------------
# Event Model
# ---------------------------
class Event(models.Model):
    name = models.CharField(max_length=255)
    details = models.TextField()
    event_date = models.DateField()
    event_time = models.TimeField()
    attendees_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.name


# ---------------------------
# Event Registration Model
# ---------------------------
class EventRegistration(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name="registrations")
    user = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    registered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.event.name}"


# ---------------------------
# Center Model
# ---------------------------
class Center(models.Model):
    name = models.CharField(max_length=200)
    address = models.CharField(max_length=300)
    phone = models.CharField(max_length=20)
    email = models.EmailField()

    def __str__(self):
        return self.name


# ---------------------------
# Contact Model
# ---------------------------
class Contact(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.email}"


# ---------------------------
# Feedback Model
# ---------------------------
class Feedback(models.Model):
    name = models.CharField(max_length=100)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name}: {self.message[:30]}"
