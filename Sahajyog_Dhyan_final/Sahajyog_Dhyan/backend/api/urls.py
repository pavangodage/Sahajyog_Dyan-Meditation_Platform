from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SessionViewSet, EventViewSet, UserProfileViewSet,
    CenterViewSet, FeedbackViewSet, ContactViewSet,
    RegisterView, LoginView
)

router = DefaultRouter()
router.register(r"sessions", SessionViewSet, basename="session")
router.register(r"events", EventViewSet, basename="event")
router.register(r"profiles", UserProfileViewSet, basename="profile")
router.register(r"centers", CenterViewSet, basename="center")
router.register(r"contact", ContactViewSet, basename="contact")
router.register(r"feedback", FeedbackViewSet, basename="feedback")

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("auth/login/", LoginView.as_view(), name="login"),
    path("", include(router.urls)),
]
