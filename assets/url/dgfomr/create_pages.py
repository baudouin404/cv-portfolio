import re
import os

base_path = r'c:\Users\PANDARE F. Baudouin\Desktop\fb.dev\CV\assets\url\DGFOMR'
opa_file = os.path.join(base_path, 'gestion-opa.html')

with open(opa_file, 'r', encoding='utf-8') as f:
    opa_content = f.read()

# 1. Gestion de la formation
form_content = opa_content.replace('Gestion des OPA', 'Gestion de la Formation')
form_content = form_content.replace('Chambres Régionales', 'Sessions de Formation')
form_content = form_content.replace('Nouvelle Chambre Régionale', 'Nouvelle Session de Formation')
form_content = form_content.replace('Libellé CRA', 'Thème')
form_content = form_content.replace('Communes <span', 'Localité <span')
form_content = form_content.replace('Bale', 'Ouagadougou')
form_content = form_content.replace('Koula', 'Bobo-Dioulasso')
form_content = form_content.replace('All-Centre', 'Agro-écologie')
form_content = form_content.replace('Liz-Ouest', 'Gestion financière')

with open(os.path.join(base_path, 'gestion-formation.html'), 'w', encoding='utf-8') as f:
    f.write(form_content)

# 2. Gestion du foncier rural
foncier_content = opa_content.replace('Gestion des OPA', 'Gestion du Foncier Rural')
foncier_content = foncier_content.replace('Chambres Régionales', 'Terrains et Parcelles')
foncier_content = foncier_content.replace('Nouvelle Chambre Régionale', 'Nouveau Terrain')
foncier_content = foncier_content.replace('Libellé CRA', 'Propriétaire / Structure')
foncier_content = foncier_content.replace('All-Centre', 'Groupement NAAM')
foncier_content = foncier_content.replace('Liz-Ouest', 'Coopérative Faso')

with open(os.path.join(base_path, 'gestion-foncier.html'), 'w', encoding='utf-8') as f:
    f.write(foncier_content)

print('Pages created successfully!')
