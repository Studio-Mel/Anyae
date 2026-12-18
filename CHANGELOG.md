# ANYAE — Personnaliser : photo qui se compose avec les choix (18/12/2026)

- **30 images générées** (Canva IA) : pour chacun des 3 pots, une photo de base vue de dessus + 9 retouches de la même photo (fleurs séchées, coquillages, pierre polie, grains de café, feuilles séchées, mèche en bois, corde en jute, ruban, petit bijou posé sur la nappe).
- Chaque retouche est découpée automatiquement (seule la zone qui change est gardée, bords adoucis) : sur le site, les calques se superposent sur la photo de base selon les choix du client, avec un fondu. Toutes les combinaisons fonctionnent (5 décors × 2 mèches × 3 finitions × avec/sans bijou, pour chaque pot), pour 437 Ko d'images au total.
- La photo est l'aperçu par défaut et évolue à chaque choix. La 3D reste disponible avec « Aperçu 3D ».
- **Le parfum propose son décor**, repris des bougies du catalogue : Linge propre et Cèdre du Liban → coquillages ; Bois de oud, Clafoutis, Jasmin, Litchi épicé, Fleur de coton → fleurs séchées ; Café → grains de café ; Thé vert → feuilles séchées. Si le client choisit lui-même un décor, il est gardé.
- Deux décors ajoutés à l'étape « Déco intérieure » (déjà présents sur les bougies du catalogue) : grains de café, feuilles séchées. Ils ont aussi leur version 3D, et ils sont disponibles dans « Ajouter une bougie » de l'Espace créatrice.
- Mention sous la photo : « Image d'illustration : chaque création est unique ». Texte alternatif décrivant la composition pour les lecteurs d'écran.
- Vérifié (Chromium simulé, iPhone 13 et ordinateur) : les 3 pots, parfum → décor, décor choisi par le client conservé, mèche bois, corde/ruban, bijou, changement de pot avec choix gardés, passage en 3D ; 0 erreur. Non testé sur un vrai iPhone.

# ANYAE — Personnaliser : la bougie évolue avec les choix (18/12/2026)

- Au choix du pot : photo réelle du pot. **Dès le premier choix du client** (cire, mèche, parfum, décor, bijou ou message), l'aperçu passe tout seul en 3D et la bougie se construit sous ses yeux.
- Si le client revient sur « Photo réelle » lui-même, on respecte son choix (plus de bascule automatique). La photo affiche alors **la liste de ses choix** sous forme d'étiquettes, mise à jour à chaque choix.
- Sans 3D possible, ou après une coupure de la 3D : photo + liste des choix.
- Corrigé : la mèche en bois devenait géante dans « Personnaliser » (l'animation d'apparition écrasait sa taille réelle).
- Vérifié (Chromium simulé, iPhone 13 et ordinateur) : photo au choix du pot → 3D après la cire → photo choisie par le client respectée, avec ses 6 choix affichés ; 0 erreur ; tests précédents OK. Non testé sur un vrai iPhone.

# ANYAE — Ajouter une bougie depuis l'Espace créatrice (18/12/2026)

## Ajouté
- Espace créatrice → Produits et prix : nouvel onglet **« + Ajouter une bougie »**.
- Dans la fiche d'une bougie, nouvelle partie **« Apparence en 3D »** : pot (bocal, couvercle bois, 3 mèches), cire, mèche, décor posé sur la cire (aucun, fleurs séchées, coquillages, pierre polie, grains de café), finition autour du pot (aucune, corde en jute, ruban). Ce sont les mêmes pièces 3D que « Personnaliser ma bougie » : la 3D du site se construit toute seule, décor du dessus compris, sans image plaquée sur la cire.
- Bouton **« Voir l'aperçu 3D »** : montre la bougie dans la fiche, telle qu'elle apparaîtra sur le site, sans rien publier.
- À l'enregistrement, les caractéristiques vides (cire, mèche, décoration) sont remplies d'après ces choix.
- Sur le site : si la créatrice ajoute sa photo, elle s'affiche en premier, avec « Voir en 3D ». Sans photo, la 3D s'affiche directement.
- Les bougies existantes gardent leur rendu actuel. On peut les passer en « 3D construite » une par une, et revenir en arrière.
- Décor plus lisible dans la vitrine : un peu plus grand, et coquillages couleur sable (sinon blancs sur cire blanche).

## Vérifié (Chromium simulé : ordinateur et iPhone 13)
- Création de « Fleur de figuier » (pot bois, mèche bois, coquillages, corde) → aperçu 3D dans la fiche → enregistrement → la bougie apparaît dans Nos bougies sur le même appareil, en 3D. 0 erreur.
- Rendus des 4 décors et des 3 pots contrôlés en image. Tests précédents (site, personnalisation, Espace créatrice, audit 5 largeurs clair/sombre, contraste AA) : OK.

## Limites
- Comme le reste du catalogue tant que la base en ligne n'est pas branchée : une bougie ajoutée est visible tout de suite sur l'appareil de la créatrice, puis pour tout le monde après « Publier » (Import, export, sauvegarde).
- Les images générées par IA des bougies actuelles ne peuvent pas être refaites par la créatrice : ses propres photos les remplacent.
- Non testé sur Safari / vrai iPhone.

# ANYAE — V5 personnalisation conservée (18/12/2026)

Fusion faite sur le site en ligne (V4, commit 09d4f21), pas sur la base du pack, pour ne rien perdre des V3/V4.

## Ajouté / modifié
- **La zone de personnalisation reste complète** : pots, cire, mèche, parfum, décors, bijou, message, récapitulatif, demande de devis.
- **Photo réelle du pot par défaut** dans le grand cadre (plus de cadre vide sur iPhone), avec deux boutons « Photo réelle » / « Aperçu 3D » (44 px min., clavier, `aria-pressed`). La photo change avec le pot choisi. La légende précise que la photo montre le contenant réel sans les options.
- **3D plus fiable** : la 3D n'est créée que si on la demande (moins de mémoire utilisée sur téléphone). Si le navigateur coupe la 3D (mémoire), le site repasse tout seul sur la photo avec un message, sans rien perdre ; « Aperçu 3D » la relance. Sans WebGL : bouton « 3D indisponible » et photo.
- **Parcours** : boutons « ← étape précédente » / « étape suivante → » sous chaque étape ; à la dernière étape, « Voir le récapitulatif ».
- **Téléphone** : cadre plus grand (460 px sur iPhone 13 au lieu de 340), bouton « Aperçu allumé » placé sous la barre pour ne pas la chevaucher.
- Message, ruban/corde, bijou et toutes les options **gardés** quand on passe photo ↔ 3D, quand on change de pot, et après une coupure de la 3D.
- Rien d'inventé : aucun prix, disponibilité, photo ou décor ajouté. Les fonds `atelier-*.webp` étaient déjà sur le site.

## Vérifié (Chromium simulé : iPhone 13, iPad mini, ordinateur 1440 px)
- Photo par défaut chargée ; choix faits en mode photo → bien appliqués en 3D ; changement de pot en 3D → tous les choix gardés (message « Pour Maman » compris) ; coupure 3D simulée → retour photo + message, relance OK, récapitulatif identique ; demande de devis complète pré-remplie dans le formulaire de contact. 0 erreur.
- Audit 375 / 430 / 768 / 1024 / 1440 px, clair et sombre : aucun débordement, aucune cible < 44 px. Contraste AA : OK. Tests V3/V4 (pages, sans WebGL, flamme, recherche, favoris, Espace créatrice) : OK.

## Non vérifié
- Safari iOS sur un vrai iPhone (la coupure de 3D a été simulée, pas reproduite sur un vrai téléphone), VoiceOver, Firefox.

# ANYAE — V4 micro-interactions (18/12/2026)

Base : site V3 en ligne (commit 5c52945), pas l'ancienne base du pack (a14f903), pour ne rien perdre de la V3.

## Ajouté
- `anyae-interactions-v4.css` / `.js` (fichiers du pack, branchés sur toutes les pages).
- 6 effets du pack conservés : rebond des boutons, boutons magnétiques (ordinateur), indicateur glissant des étapes de personnalisation, menu qui s'ouvre depuis le bouton, inclinaison des tuiles, chargement des images.
  - Corrigé : l'indicateur d'étapes disparaissait à chaque changement d'étape (les étapes sont redessinées) → il est remis à chaque rendu.
  - Corrigé : l'inclinaison écrasait l'animation d'apparition des tuiles → elle passe par des variables CSS.
- **Recherche** (loupe dans l'en-tête) : cherche uniquement dans les 16 références du site (12 bougies/lampions + 4 trios), par nom, senteur, pierre, description, sans accents. Choisir un résultat ouvre la fiche. Clavier : flèches, Entrée, Échap. Aucun produit inventé ; message clair si rien ne correspond.
- **Cœur liquide (favoris)** à côté du nom dans chaque fiche bougie / bijou. `aria-pressed`, libellé « Ajouter … aux favoris / Retirer … des favoris », annonce lecteur d'écran. Favoris gardés sur l'appareil (localStorage `anyae-favoris`), uniquement quand la visiteuse clique : rien n'est envoyé, aucun cookie de suivi, donc pas de bandeau de consentement nécessaire. Les favoris s'affichent quand on ouvre la recherche vide.
- **Maintenir pour confirmer** dans l'Espace créatrice, seulement pour les actions définitives (supprimer, effacer, restaurer, vider, écraser) : maintenir le bouton 1,2 s à la souris, au doigt ou avec Entrée/Espace maintenue ; un simple clic ne fait rien ; consigne lue par les lecteurs d'écran. Les autres confirmations restent « Oui, confirmer ».

## Pas fait (volontairement)
- **Bouton à progression** sur le formulaire de devis : non installé, car le formulaire ne fait pas encore d'envoi réel (il prépare un message). Le pack interdit un succès simulé. À faire le jour où un vrai envoi sera branché, avec l'accord de Melvyn.

## Vérifié
- Chromium ordinateur 1280 px et iPhone 13 simulé : recherche (bougie et bijou), ouverture de la fiche, favori, persistance après rechargement, recherche sans résultat, indicateur d'étapes, maintien dans l'Espace créatrice (clic court refusé, maintien accepté). 0 erreur.
- Audit 375 / 430 / 768 / 1024 / 1440 px × clair / sombre : aucun débordement, aucune cible < 44 px.
- Contraste WCAG AA : toutes les pages passent. Tests existants (pages, 3D, sans WebGL, configurateur, Espace créatrice, thème sombre) : OK.

## Non vérifié
- Safari réel / vrai iPhone, VoiceOver, Firefox. À tester par Melvyn sur son iPhone.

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
