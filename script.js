/* =========================================================
   Quiz VIH/SIDA : Vrai ou faux ?
   ========================================================= */

/* ---------- 1. Les questions ----------
   reponse : true = Vrai, false = Faux
   */
const QUESTIONS = [
  {
    question: "On peut attraper le VIH en embrassant quelqu'un.",
    reponse: false,
    explication: "Le VIH ne se transmet pas par la salive. Un baiser, même sur la bouche, ne présente pas de risque."
  },
  {
    question: "il est possible de mourir du vih/sida.",
    reponse: false,
    explication: "Le VIH affaiblit just le systeme immunitaire(les lymphocytes T4 )et les maladies opportinistes (hepatite et autres)emprofites pour te tuer ."
  },
  {
    question: "Une piqûre de moustique peut transmettre le VIH.",
    reponse: false,
    explication: "Le virus ne se multiplie pas dans le moustique et ne passe pas d'une personne à l'autre par piqûre."
  },
  {
    question: "Le VIH et le sida, c'est la même chose.",
    reponse: false,
    explication: "Le VIH est le virus. Le sida est le stade avancé de l'infection, quand le système immunitaire est très affaibli. Avec un traitement, on peut ne jamais y arriver."
  },
  {
    question: "Une personne qui a l'air en bonne santé peut avoir le VIH.",
    reponse: true,
    explication: "Pendant des années, le VIH peut ne donner aucun signe. Seul un test de dépistage permet de savoir."
  },
  {
    question: "Seul un test de dépistage permet de savoir si on a le VIH.",
    reponse: true,
    explication: "Les symptômes ne suffisent pas. Un test, rapide et confidentiel, est le seul moyen d'être sûr."
  },
  {
    question: "Serrer la main ou partager un verre avec une personne séropositive est dangereux.",
    reponse: false,
    explication: "Le VIH ne se transmet pas par les contacts de la vie courante : poignée de main, verre, assiette, toilettes, accolade."
  },
  {
    question: "Le préservatif, bien utilisé, protège contre le VIH.",
    reponse: true,
    explication: "Utilisé correctement à chaque rapport, le préservatif réduit fortement le risque de transmission du VIH."
  },
  {
    question: "Avec un traitement, une personne séropositive peut vivre longtemps et en bonne santé.",
    reponse: true,
    explication: "Les traitements antirétroviraux, pris régulièrement, permettent de vivre longtemps avec une qualité de vie proche de la normale."
  },
  {
    question: "Une personne sous traitement dont la charge virale est indétectable ne transmet pas le VIH par voie sexuelle.",
    reponse: true,
    explication: "Quand le traitement est bien suivi et que la charge virale reste indétectable, le virus n'est pas transmis lors des rapports sexuels."
  },
  {
    question: "Une mère séropositive transmet toujours le VIH à son bébé.",
    reponse: false,
    explication: "Avec un suivi médical et un traitement pendant la grossesse et l'accouchement, le risque devient très faible."
  }
];

/* ---------- 2. Les éléments de la page ---------- */
const ecrans = {
  accueil: document.getElementById("ecran-accueil"),
  quiz: document.getElementById("ecran-quiz"),
  final: document.getElementById("ecran-final")
};

const btnCommencer = document.getElementById("btn-commencer");
const btnVrai = document.getElementById("btn-vrai");
const btnFaux = document.getElementById("btn-faux");
const btnSuivant = document.getElementById("btn-suivant");
const btnRejouer = document.getElementById("btn-rejouer");

const texteQuestion = document.getElementById("question");
const compteur = document.getElementById("compteur");
const scoreCourant = document.getElementById("score-courant");
const anneau = document.getElementById("anneau");

const zoneExplication = document.getElementById("zone-explication");
const texteResultat = document.getElementById("resultat");
const texteExplication = document.getElementById("explication");

const anneauFinal = document.getElementById("anneau-final");
const scoreFinal = document.getElementById("score-final");
const messageFinal = document.getElementById("message-final");

/* ---------- 3. Variables du jeu ---------- */
let questionsDuJeu = []; // les questions dans un ordre mélangé
let indexCourant = 0;    // numéro de la question en cours (0 = la première)
let score = 0;
let dejaRepondu = false; // empêche de répondre deux fois à la même question

/* ---------- 4. Fonctions utiles ---------- */

// Mélange un tableau (méthode de Fisher-Yates) sans modifier l'original
function melanger(tableau) {
  const copie = tableau.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copie[i];
    copie[i] = copie[j];
    copie[j] = temp;
  }
  return copie;
}

// Affiche un seul écran à la fois
function afficherEcran(nom) {
  for (const cle in ecrans) {
    ecrans[cle].classList.remove("actif");
  }
  ecrans[nom].classList.add("actif");
}

// Remplit l'anneau : pourcentage de 0 à 100
function majAnneau(element, pourcentage) {
  element.style.setProperty("--p", pourcentage);
}

/* ---------- 5. Déroulement du quiz ---------- */

function commencer() {
  questionsDuJeu = melanger(QUESTIONS);
  indexCourant = 0;
  score = 0;
  afficherEcran("quiz");
  afficherQuestion();
}

function afficherQuestion() {
  const q = questionsDuJeu[indexCourant];
  const total = questionsDuJeu.length;

  dejaRepondu = false;

  texteQuestion.textContent = q.question;
  compteur.textContent = (indexCourant + 1) + "/" + total;
  scoreCourant.textContent = "Score : " + score;
  majAnneau(anneau, (indexCourant / total) * 100);

  // Remet les boutons à zéro
  for (const bouton of [btnVrai, btnFaux]) {
    bouton.disabled = false;
    bouton.classList.remove("bonne", "mauvaise");
  }

  // Cache l'explication jusqu'à la réponse
  zoneExplication.classList.add("cache");
  texteResultat.classList.remove("juste", "erreur");
}

// choix = true (Vrai) ou false (Faux)
function repondre(choix) {
  if (dejaRepondu) {
    return;
  }
  dejaRepondu = true;

  const q = questionsDuJeu[indexCourant];
  const total = questionsDuJeu.length;
  const estJuste = (choix === q.reponse);

  if (estJuste) {
    score++;
  }

  // Couleurs : le bon bouton en vert, le choix erroné en rouge
  const boutonBonneReponse = q.reponse ? btnVrai : btnFaux;
  const boutonChoisi = choix ? btnVrai : btnFaux;
  btnVrai.disabled = true;
  btnFaux.disabled = true;
  boutonBonneReponse.classList.add("bonne");
  if (!estJuste) {
    boutonChoisi.classList.add("mauvaise");
  }

  // Résultat et explication
  texteResultat.textContent = estJuste ? "Bonne réponse !" : "Mauvaise réponse";
  texteResultat.classList.add(estJuste ? "juste" : "erreur");
  texteExplication.textContent = q.explication;

  // Le dernier bouton change de texte
  const derniere = (indexCourant === total - 1);
  btnSuivant.textContent = derniere ? "Voir mon score" : "Suivant";

  zoneExplication.classList.remove("cache");
  scoreCourant.textContent = "Score : " + score;
  majAnneau(anneau, ((indexCourant + 1) / total) * 100);

  btnSuivant.focus();
}

function suivant() {
  indexCourant++;
  if (indexCourant < questionsDuJeu.length) {
    afficherQuestion();
  } else {
    afficherFin();
  }
}

function afficherFin() {
  const total = questionsDuJeu.length;
  const pourcentage = (score / total) * 100;

  afficherEcran("final");
  scoreFinal.textContent = score + "/" + total;

  // L'anneau part de 0 puis se remplit, pour qu'on voie l'animation
  majAnneau(anneauFinal, 0);
  setTimeout(function () {
    majAnneau(anneauFinal, pourcentage);
  }, 80);

  if (pourcentage >= 90) {
    messageFinal.textContent = "Excellent ! Tu connais très bien le sujet. Partage ce que tu sais autour de toi.";
  } else if (pourcentage >= 60) {
    messageFinal.textContent = "Bien joué ! Rejoue pour retenir les réponses que tu as ratées.";
  } else {
    messageFinal.textContent = "Tu as découvert des choses utiles. Rejoue pour mieux retenir. En cas de doute, un test de dépistage est le seul moyen d'être sûr.";
  }
}

/* ---------- 6. Les clics sur les boutons ---------- */
btnCommencer.addEventListener("click", commencer);
btnVrai.addEventListener("click", function () { repondre(true); });
btnFaux.addEventListener("click", function () { repondre(false); });
btnSuivant.addEventListener("click", suivant);
btnRejouer.addEventListener("click", commencer);

/*pour effet d ela souris (le cercle suivant la soiurus) */
const mouse = document.querySelector(".mouse");

window.addEventListener("mousemove", (e) =>{
    mouse.style.left = e.pageX +"px";
    mouse.style.top = e.pageY +"px";
});

const bigmouse = document.querySelector(".bigmouse");

window.addEventListener("mousemove", (e) =>{
    bigmouse.style.left = e.pageX +"px";
    bigmouse.style.top = e.pageY +"px";
});
window.addEventListener("mousedown",function() {
   mouse.style.transform="scale(2) translate(-25%,-25%)";
});
window.addEventListener("mouseup",() =>{
    mouse.style.transform="scale(1)translate(-50%,-50%)";
});