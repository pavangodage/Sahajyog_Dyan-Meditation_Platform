from django.contrib import admin
from .models import Event,MeditationSession,Center,EventRegistration # or MeditationSession

admin.site.register(Event)  # register your model here
admin.site.register(MeditationSession) 
admin.site.register(EventRegistration)
from django.contrib import admin
from .models import Center

@admin.register(Center)
class CenterAdmin(admin.ModelAdmin):
    list_display = ("name", "phone", "email")
    search_fields = ("name", "address", "email")
from django.contrib import admin
from .models import Contact

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at")
    search_fields = ("name", "email")
    list_filter = ("created_at",)
from django.contrib import admin
from .models import Feedback

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ("name", "message", "created_at")
    list_filter = ("created_at",)
    search_fields = ("name", "message")
