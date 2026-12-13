/* ANYAE — connexion à la base en ligne (Supabase).
   Laisser à null tant que Melvyn n'a pas validé l'architecture.
   « url » et « anonKey » sont publiques par conception : la sécurité vient des règles RLS de la base.
   Ne JAMAIS mettre ici la clé « service_role » ni aucun mot de passe.
   Exemple, une fois le projet créé :
   window.ANYAE_SUPABASE = { url:'https://xxxx.supabase.co', anonKey:'eyJ…', demandes:false };
   demandes:true = les demandes du site sont enregistrées dans la gestion (à activer après un test). */
window.ANYAE_SUPABASE = null;
