from django.shortcuts import render
from django.core.mail import send_mail
from django.conf import settings

# Create your views here.



def envoyer_message(request):
    if request.method == 'POST':
        nom = request.POST.get('nom')
        email = request.POST.get('email')
        projet = request.POST.get('projet')
        message = request.POST.get('message')
        phone = request.POST.get('whatsapp')
        admin_email = getattr(settings, 'ADMIN_EMAIL', getattr(settings, 'EMAIL_HOST_USER', None))

        if nom and email:
            send_mail(
                projet,
                f"Message de {nom} ({email}) de numero {phone} :\n\n{message}",
                settings.EMAIL_HOST_USER,  
                [admin_email],
                fail_silently=False,
            )
            return render(request, 'index.html', {'success': "message bien envoyé"})
        else:
            # On renvoie les valeurs déjà saisies pour ne pas perdre la saisie
            context = {
                'erreur': "Veuillez remplir tous les champs obligatoires.",
                'nom': nom,
                'email': email,
                'projet': projet,
                'message': message,
                'whatsapp': phone,
            }
            return render(request, 'index.html', context)
    else:
        return render(request, 'index.html')
