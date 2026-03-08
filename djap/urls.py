from django.urls import path
from . import views

urlpatterns = [
    path('', views.base, name="mainhome"),
    path('intro/',views.intro, name="intro"),
    path('about/', views.about, name="about"),
    path('skill/',views.skill, name="skill"),
    path('contact/',views.contact, name="contact"),
    path('project/',views.project, name="project"),
    path('profile/',views.profile, name="profile"),
    path('part/', views.part, name="home"),
]