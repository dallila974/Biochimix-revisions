# Révisions : mettre le site en ligne (guide pas à pas)

Les pages et les exercices sont statiques. Netlify héberge aussi les formulaires et les avis publics. Une fois en ligne, n'importe qui peut ouvrir le site avec un simple lien.

## 1. Adresse du site
Le site et son formulaire de contact sont hébergés sur Netlify à l’adresse `https://biochimix-revisions.netlify.app`. Les URL canoniques, le sitemap et `robots.txt` utilisent cette adresse. Si tu changes de domaine, mets ces adresses à jour avant de republier.

## 2. Être trouvé sur Google et Bing
1. Vérifie que l’accueil et `sitemap.xml` s’ouvrent sans connexion : un accès protégé empêche leur exploration publique.
2. Dans **Google Search Console**, ajoute `https://biochimix-revisions.netlify.app/` comme propriété « Préfixe de l’URL », puis suis la vérification proposée par Google.
3. Dans « Sitemaps », soumets `sitemap.xml`. Dans « Inspection de l’URL », tu peux demander l’indexation de l’accueil.
4. Dans **Bing Webmaster Tools**, importe la propriété vérifiée depuis Google Search Console, puis vérifie que le sitemap apparaît dans Bing.
L'indexation prend de quelques jours à quelques semaines. Personne ne peut garantir une position précise dans les résultats.

## 3. Ce qui aide vraiment à monter dans les résultats
- Mets le lien du site dans les bios TikTok, Instagram, YouTube, et dans les descriptions de tes vidéos.
- Demande à d'autres sites étudiants ou à ta communauté de faire un lien vers toi.
- Ajoute des pages de contenu utiles (une fiche par notion, par exemple) : chaque page a son titre, sa description et son contenu.
- Garde le site rapide et à jour, et réponds aux questions que les étudiants tapent vraiment sur Google.

## Ce qui est déjà prêt dans le site
- Des pages prévues pour l’indexation, dont le module « La glycolyse », le Blog et la page Contact, avec un titre, une description et un contenu propres à chacune.
- Balisage pour Google : adresse canonique, Open Graph (aperçu sur les réseaux), données structurées (site, application, questions fréquentes, fil d'Ariane).
- `sitemap.xml`, `robots.txt`, `404.html`, icônes, manifeste d'application web.
- Pages « Mon compte », « Mentions légales » et « Message envoyé » en `noindex` (non référencées volontairement).

## À savoir
- Le suivi, le profil et le mot de passe restent **dans le navigateur de chaque visiteur**. Il n'y a pas de synchronisation entre appareils ni de récupération par e-mail.
- Les polices (Bebas Neue, Allura, Pacifico, Nunito Sans) sont chargées depuis Google Fonts. Pour plus de confidentialité, tu peux les télécharger et les héberger toi-même.
- Les messages du formulaire de contact sont enregistrés dans Netlify Forms. Ils ne sont pas transférés par e-mail par ce formulaire.
- Les avis arrivent dans le formulaire Netlify « avis-etudiants ». Le site montre un aperçu privé à l’auteur dès l’envoi, puis affiche publiquement les avis vérifiés par le filtre de Netlify. Une adresse e-mail dans le champ facultatif n’est jamais recopiée dans la liste publique.
- Supprimer une soumission Netlify Forms ne retire pas sa copie publique. Pour retirer un avis affiché, supprime la ligne de `community_reviews` dont l’identifiant correspond au champ `review_id` de la soumission.
- Le sélecteur `EN` / `FR` mémorise la langue dans le navigateur. Il traduit les textes de l’interface sans recharger la page. Les commentaires des étudiants restent dans leur langue d’origine.

## Mettre à jour les traductions
Le texte français reste la référence dans les pages et les modules. Pour ajouter ou modifier une traduction, mets à jour le catalogue correspondant : `assets/translations.js` pour les pages et la communauté, `assets/translations-exercises.js` pour l’entraînement et le suivi, `assets/translations-library.js` pour les représentations et l’atelier.

Chaque ligne associe un texte français à son équivalent anglais, séparés par `|` (utilise `¦` si le texte affiche une barre verticale). Pour les phrases dynamiques, `¤` capture un fragment traduisible et `§` une valeur à conserver telle quelle, réutilisés dans l’ordre avec `{1}`, `{2}`, etc. Les éléments `translate="no"` restent intacts. Les réponses et valeurs de sélection doivent rester indépendantes du texte affiché.

Les fiches et les QCM de glycolyse sont définis dans `assets/glycolysis-data.js`, avec des paires `[français, anglais]`. Le module change de langue sans perdre les réponses sélectionnées. Ses résultats rejoignent le même suivi local que les autres exercices.

## Ajouter un article au blog

Ajoute un objet au tableau `articles` dans `assets/blog.js`. Renseigne `category` avec `methods`, `organization` ou `deals`, puis `fr` avec `title` et `summary`. Ajoute `en` avec les mêmes champs pour afficher la version anglaise ; sinon, la carte reste en français. Le champ `href` est facultatif et permet de rendre le titre cliquable vers l’article complet.

## Installer et utiliser Biochimix Révisions hors connexion

Ouvre une première fois le site avec une connexion pour enregistrer les pages et les exercices. Sur un navigateur qui propose l’installation, utilise le bouton de l’accueil ou le menu du navigateur. Dans Safari sur iPhone ou iPad, passe par le menu Partager puis « Sur l’écran d’accueil ».

Les exercices, le Blog et le suivi local peuvent être consultés hors connexion après cette première visite. Les avis déjà chargés peuvent être relus, mais il faut une connexion pour publier un avis, envoyer un message de contact ou ouvrir un site externe. L’application ne synchronise ni le profil ni les résultats entre appareils.
