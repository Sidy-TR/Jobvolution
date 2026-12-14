// Job’Volution – script commun
// Marque le lien de navigation de la page courante (manipulation du DOM uniquement).

var liens = document.querySelectorAll(".main-nav a");
var pageCourante = window.location.pathname.split("/").pop();

for (var i = 0; i < liens.length; i++) {
  if (liens[i].getAttribute("href") === pageCourante) {
    liens[i].setAttribute("aria-current", "page");
  }
}



// Exploration des métiers sur la page d’accueil
var liste = document.querySelector("#liste-metiers");

if (liste) {
  var photosAccueil = {
    "Eleveurs": "img/eleveurs.jpg",
    "Viticulteurs, arboriculteurs": "img/viticulteurs.jpg",
    "Ouvriers de la métallurgie, du verre, de la céramique et des matériaux de construction": "img/metallurgie.jpg",
    "Ouvriers, techniciens et agents de maîtrise du textile et du cuir": "img/textile.jpg",
    "Ouvriers de la manutention": "img/manutention.jpg",
    "Secrétaires": "img/secretaires.jpg",
    "Employés administratifs d'entreprise et d'administration publique": "img/administratifs.jpg",
    "Chefs de projet et directeurs de service informatique": "img/chefs-projet.jpg",
    "Experts et consultants en systèmes d'information": "img/consultants.jpg",
    "Ingénieurs et cadres d'étude, recherche et développement (industrie)": "img/ingenieurs.jpg",
    "Vendeurs": "img/vendeurs.jpg",
    "Hôtellerie, restauration, alimentation": "img/hotellerie.jpg",
    "Bouchers, charcutiers, boulangers": "img/bouchers.jpg",
    "Coiffeurs": "img/coiffeurs.jpg",
    "Infirmiers et sages-femmes": "img/infirmiers.jpg",
    "Enseignants": "img/enseignants.jpg"
  };
  var boutons = document.querySelectorAll(".filtres-tendance button");
  var secteur = document.querySelector("#filtre-secteur");
  var resultat = document.querySelector("#resultat-metiers");
  var filtre = "tous";

  // Récupérer les données du fichier JSON
  fetch("metiers.json")
    .then(function(reponse) {
      return reponse.json();
    })
    .then(function(donnees) {
      for (var metier of donnees) {
        if (metier.Année == 2004) {
          // Chercher le même métier en 2024
          for (var fin of donnees) {
            if (fin.Libellé == metier.Libellé && fin.Année == 2024) {
              var evolution = (fin.Effectif - metier.Effectif) / metier.Effectif * 100;
              var tendance = "stable";
              var icone = "";
              var signe = "";

              if (evolution > 0) {
                tendance = "croissance";
                icone = '<img src="img/trending_up.svg" alt="">';
                signe = "+";
              } else if (evolution < 0) {
                tendance = "recul";
                icone = '<img src="img/trending_down.svg" alt="">';
              }

              // Ajouter une carte pour chaque métier
              liste.innerHTML += `
                <a class="carte-metier" data-tendance="${tendance}" data-secteur="${metier.Secteur}"
                   href="chronologie.html?metier=${encodeURIComponent(metier.Libellé)}">
                  <img class="carte-photo" src="${photosAccueil[metier.Libellé]}" alt="">
                  <div class="carte-contenu">
                    <span class="badge secteur-${metier.Secteur}">${metier.Secteur}</span>
                    <p class="carte-categorie">${metier.Catégorie}</p>
                    <h2>${metier.Libellé}</h2>
                    <div class="carte-bas">
                      <span class="carte-evolution">${icone} ${signe}${evolution.toFixed(1)} %</span>
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </a>`;
              break;
            }
          }
        }
      }
      filtrerMetiers();
    })
    .catch(function() {
      resultat.textContent = "Impossible de charger les métiers.";
    });

  // Afficher les cartes qui correspondent aux filtres
  function filtrerMetiers() {
    var cartes = document.querySelectorAll(".carte-metier");
    var nombre = 0;

    for (var carte of cartes) {
      var bonneTendance = filtre == "tous" || carte.dataset.tendance == filtre;
      var bonSecteur = secteur.value == "tous" || carte.dataset.secteur == secteur.value;

      if (bonneTendance && bonSecteur) {
        carte.style.display = "";
        nombre++;
      } else {
        carte.style.display = "none";
      }
    }

    if (nombre == 0) {
      resultat.textContent = "Aucun métier ne correspond aux filtres.";
    } else {
      resultat.textContent = nombre + " métier(s)";
    }
  }

  // Changer le filtre quand on clique sur un bouton
  for (var bouton of boutons) {
    bouton.addEventListener("click", function() {
      filtre = this.dataset.tendance;
      for (var autreBouton of boutons) {
        autreBouton.setAttribute("aria-pressed", "false");
      }
      this.setAttribute("aria-pressed", "true");
      filtrerMetiers();
    });
  }

  secteur.addEventListener("change", filtrerMetiers);
}
