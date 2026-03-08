from django.shortcuts import render

# Create your views here.
def part(request):
    return render(request, 'home.html')
def intro(request):
    return render(request, 'introduction.html')
def about(request):
    return render(request, 'aboutus.html')
def skill(request):
    return render(request, 'skills.html')
def contact(request):
    return render(request, 'contactus.html')
def project(request):
    return render(request, 'projects.html')
def profile(request):
    return render(request, 'profile.html')
def base(request):
    return render(request, 'base.html')