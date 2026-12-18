# ANYAE — CHANGELOG (finition premium V3)

Base : la version en ligne (commit a14f903, qui inclut déjà le pack « personnalisation V2 »), plus les apports du pack « ANYAE-REFONTE-PREMIUM-COMPLET-POUR-CLAUDE ».

## Repris du pack
- Coulage de la cire sans flamme : la flamme reste éteinte pendant toute la montée de la cire.
- Mise en page du configurateur (bloc « ANYAE V3 » dans `anyae-theme-auto.css`) : scène plus haute, collée en haut de l'écran sur ordinateur, en une colonne sur tablette et téléphone, avec le fond `assets/premium/atelier-bougies.webp` flouté derrière la 3D.
- Les 3 fonds `assets/premium/atelier-*.webp`, utilisés uniquement en décor, jamais comme photo de produit.

## Configurateur (Personnaliser)
- **Flamme éteinte par défaut** pendant la fabrication. Un bouton « Aperçu allumé » apparaît quand la mèche est choisie, que la cire est coulée et que le pot est ouvert. Il bascule en « Éteindre l'aperçu », avec `aria-pressed` pour les lecteurs d'écran. La flamme ne s'allume jamais pendant le coulage ni quand le couvercle bois est fermé.
- **Pot plus grand** dans la scène (environ +15 à 20 % selon l'écran), surtout sur téléphone.
- **Bocal** : le collier d'acier est serré sur le col, et le levier arrière est retiré, car vu à travers le verre il ressemblait à un objet flottant.
- Le bouton final devient « Préparer ma demande de devis » : rien n'est vendu ni encaissé en ligne.
- Vérifié : changer de pot ne réinitialise ni le message, ni la corde ou le ruban, ni le bijou. Seule une option incompatible avec le nouveau pot est retirée, avec un message qui le signale (comportement existant).
- Prix : affichés seulement s'ils sont validés, sinon « Prix à définir ».

## Accessibilité
- Toutes les cibles tactiles font au moins 44 px : liens « fiche », « Voir en 3D », boutons de filtre, Itinéraire, Instagram, Facebook, onglets « Préparer un message » et « Prendre rendez-vous ».
- Contraste AA : le texte provisoire « Portrait de la créatrice » est assombri en clair et éclairci en sombre. Les autres textes des 7 pages passent AA en clair comme en sombre (mesure automatique).
- Contour visible au clavier sur le nouveau bouton de flamme.

## Performance
- Dimensions explicites (`width` et `height`) et chargement différé sur les images de l'accueil et sur la photo de Nos bougies : pas de saut de mise en page.

## Vérité des produits
- Les 16 références (noms, prix, ingrédients, descriptions, photos dans `img/`) n'ont pas été modifiées.
- Aucune image de la maquette PNG n'a été reprise.

## Vérifications effectuées
- Largeurs 375, 430, 768, 1024 et 1440 px, en clair et en sombre : aucun débordement horizontal sur les 7 pages, aucune cible tactile sous 44 px.
- Contraste mesuré sur les 7 pages, en clair et en sombre (hors textes posés sur photo, vérifiés à l'œil).
- Parcours complet : choix du pot, cire (coulage sans flamme), mèche, aperçu allumé ou éteint, parfum, décors, bijou, message, changement de pot avec conservation des choix, récapitulatif, demande de devis, formulaire de contact, calendrier de rendez-vous.
- Pot couvercle bois : couvercle posé à côté, fermeture à la fin, flamme éteinte une fois fermé.
- Repli sans WebGL : les photos s'affichent, pas d'écran noir.
- Rien ne bouge sans défilement (mesure de pixels sur l'accueil, Nos bougies et Nos bijoux).
- Espace de gestion : aucune erreur, catalogue à jour.
- Navigateurs : Chromium (ordinateur, iPhone 13 simulé, iPad simulé).

## Non vérifié
- Safari iOS réel et Safari macOS : moteur WebKit impossible à installer dans l'environnement de test. À contrôler sur un vrai iPhone.
- Lecteur d'écran réel (VoiceOver) : seuls les attributs ARIA ont été vérifiés.
- Performance mesurée sur un vrai téléphone (fluidité de la 3D, batterie).

## Points connus
- Les photos de Nos bougies sont des images d'illustration générées par IA, à la demande de Melvyn, avec la mention « Image d'illustration · chaque bougie est unique ». Les vraies photos restent dans `img/`. Le pack demande de ne jamais remplacer les vraies photos : à trancher par Melvyn.
- Il n'existe toujours pas de vraie photo de portrait pour Notre histoire : il faut une photo.
