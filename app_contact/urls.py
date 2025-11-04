from django.urls import path
from . import views
urlpatterns = [
    path('envoyer_message', views.envoyer_message, name='envoyer_message'),
]