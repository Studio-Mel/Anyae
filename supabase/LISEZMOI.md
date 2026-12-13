# ANYAE — passer la gestion en ligne (Supabase)

Tant que `anyae-config.js` contient `window.ANYAE_SUPABASE = null;`, la gestion (`gestion.html`) fonctionne **sur l'appareil seulement**, sans identifiant.

## Mise en route (après accord de Melvyn)
1. Créer un projet sur supabase.com (région Europe, ex. Paris ou Francfort).
2. SQL Editor → coller `schema.sql` → Run.
3. Authentication → Users → Add user : e-mail de la créatrice + mot de passe provisoire (elle le changera dans « Compte et sécurité »).
4. SQL Editor : `insert into public.admins (user_id, role) select id, 'admin' from auth.users where email = '...';`
5. Authentication → URL Configuration : ajouter `https://studio-mel.github.io/Anyae/gestion.html` dans les « Redirect URLs » (lien « mot de passe oublié »).
6. Project Settings → API : copier l'URL du projet et la clé **anon public** dans `anyae-config.js` :
   `window.ANYAE_SUPABASE = { url:'https://xxxx.supabase.co', anonKey:'…', demandes:false };`
   **Jamais la clé `service_role`.**
7. Sur l'appareil où la créatrice a déjà saisi des données : « Import, export, sauvegarde » → Télécharger la sauvegarde ; puis, une fois connectée en ligne → Restaurer.
8. Tester une demande depuis le site, puis passer `demandes:true`.

## Sauvegardes
- Offre gratuite : pas de sauvegarde automatique, et le projet se met en pause après 7 jours sans activité (le site continue de s'afficher avec la dernière version publiée sur GitHub ; la gestion affiche un message jusqu'à la réactivation).
- Bouton « Télécharger la sauvegarde » dans la gestion : un fichier complet, à faire chaque semaine.
- Offre Pro (25 $/mois) : sauvegardes quotidiennes 7 jours et plus de mise en pause.
