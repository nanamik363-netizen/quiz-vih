/* =========================================================
   Service worker du quiz : fait fonctionner l'app hors ligne
   ========================================================= */

// Change ce numéro (v2, v3...) à chaque modification des fichiers,
// pour que les téléphones récupèrent la nouvelle version.
const NOM_CACHE = "quiz-vih-v1";

// Fichiers indispensables : si l'un manque, l'installation échoue
const FICHIERS_PRINCIPAUX = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json"
];

// Icônes : si elles manquent, l'app marche quand même
const ICONES = [
  "./icons/aids.jpeg",
  "./icons/humano.jpeg"
];

/* ---------- 1. Installation : on enregistre les fichiers ---------- */
self.addEventListener("install", function (evenement) {
  evenement.waitUntil(
    caches.open(NOM_CACHE).then(function (cache) {
      const ajoutIcones = ICONES.map(function (url) {
        return cache.add(url).catch(function () {});
      });
      return cache.addAll(FICHIERS_PRINCIPAUX).then(function () {
        return Promise.all(ajoutIcones);
      });
    }).then(function () {
      return self.skipWaiting(); // active tout de suite la nouvelle version
    })
  );
});

/* ---------- 2. Activation : on supprime les anciens caches ---------- */
self.addEventListener("activate", function (evenement) {
  evenement.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(
        noms
          .filter(function (nom) { return nom !== NOM_CACHE; })
          .map(function (nom) { return caches.delete(nom); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* ---------- 3. Chaque demande de fichier ----------
   On regarde d'abord dans le cache. Sinon, on va sur internet. */
self.addEventListener("fetch", function (evenement) {
  // On ne gère que les lectures de pages et de fichiers
  if (evenement.request.method !== "GET") {
    return;
  }

  evenement.respondWith(
    caches.match(evenement.request).then(function (reponseEnCache) {
      if (reponseEnCache) {
        return reponseEnCache;
      }
      return fetch(evenement.request).catch(function () {
        // Hors ligne et fichier inconnu : on renvoie la page principale
        if (evenement.request.mode === "navigate") {
          return caches.match("./index.html");
        }
      });
    })
  );
});
