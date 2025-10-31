from django.urls import path
from . import views

urlpatterns = [
    path("", views.comment_api, name="comment_api"),
]