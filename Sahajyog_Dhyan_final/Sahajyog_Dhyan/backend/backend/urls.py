from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

# Simple home view to check if backend is running
def home(request):
    return JsonResponse({"message": "Sahajyog Dhyan Backend Running Successfully"})

urlpatterns = [
    path("", home),            # Home route
    path("admin/", admin.site.urls),
    path("api/", include("api.urls")),  # Include API routes
]
