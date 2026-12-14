// Données extraites pour les 5 années cibles (avec la catégorie "Autres")
const donneesBrutes = [
    { "Année": 2004, "Libellé": "Agriculteurs", "Effectif": 755900, "Part": 3.0 },
    { "Année": 2009, "Libellé": "Agriculteurs", "Effectif": 631800, "Part": 2.4 },
    { "Année": 2014, "Libellé": "Agriculteurs", "Effectif": 599200, "Part": 2.3 },
    { "Année": 2019, "Libellé": "Agriculteurs", "Effectif": 500800, "Part": 1.8 },
    { "Année": 2024, "Libellé": "Agriculteurs", "Effectif": 388800, "Part": 1.3 },

    { "Année": 2004, "Libellé": "Artisans, commerçants et chefs d’entreprise", "Effectif": 1401100, "Part": 5.5 },
    { "Année": 2009, "Libellé": "Artisans, commerçants et chefs d’entreprise", "Effectif": 1527900, "Part": 5.8 },
    { "Année": 2014, "Libellé": "Artisans, commerçants et chefs d’entreprise", "Effectif": 1537200, "Part": 5.8 },
    { "Année": 2019, "Libellé": "Artisans, commerçants et chefs d’entreprise", "Effectif": 1655700, "Part": 6.0 },
    { "Année": 2024, "Libellé": "Artisans, commerçants et chefs d’entreprise", "Effectif": 1986500, "Part": 6.8 },

    { "Année": 2004, "Libellé": "Cadres et professions intellectuelles supérieures", "Effectif": 3947200, "Part": 15.4 },
    { "Année": 2009, "Libellé": "Cadres et professions intellectuelles supérieures", "Effectif": 4441800, "Part": 16.8 },
    { "Année": 2014, "Libellé": "Cadres et professions intellectuelles supérieures", "Effectif": 4668900, "Part": 17.5 },
    { "Année": 2019, "Libellé": "Cadres et professions intellectuelles supérieures", "Effectif": 5485900, "Part": 20.0 },
    { "Année": 2024, "Libellé": "Cadres et professions intellectuelles supérieures", "Effectif": 6663800, "Part": 23.0 },

    { "Année": 2004, "Libellé": "Professions intermédiaires", "Effectif": 5643100, "Part": 22.1 },
    { "Année": 2009, "Libellé": "Professions intermédiaires", "Effectif": 6097800, "Part": 23.1 },
    { "Année": 2014, "Libellé": "Professions intermédiaires", "Effectif": 6566500, "Part": 24.7 },
    { "Année": 2019, "Libellé": "Professions intermédiaires", "Effectif": 6815700, "Part": 24.8 },
    { "Année": 2024, "Libellé": "Professions intermédiaires", "Effectif": 7303400, "Part": 25.2 },

    { "Année": 2004, "Libellé": "Employés", "Effectif": 7680000, "Part": 30.0 },
    { "Année": 2009, "Libellé": "Employés", "Effectif": 7973200, "Part": 30.1 },
    { "Année": 2014, "Libellé": "Employés", "Effectif": 7770700, "Part": 29.1 },
    { "Année": 2019, "Libellé": "Employés", "Effectif": 7555300, "Part": 27.5 },
    { "Année": 2024, "Libellé": "Employés", "Effectif": 7212000, "Part": 24.9 },

    { "Année": 2004, "Libellé": "Ouvriers", "Effectif": 6024700, "Part": 23.6 },
    { "Année": 2009, "Libellé": "Ouvriers", "Effectif": 5677600, "Part": 21.5 },
    { "Année": 2014, "Libellé": "Ouvriers", "Effectif": 5391300, "Part": 20.2 },
    { "Année": 2019, "Libellé": "Ouvriers", "Effectif": 5344400, "Part": 19.5 },
    { "Année": 2024, "Libellé": "Ouvriers", "Effectif": 5210100, "Part": 18.0 },

    { "Année": 2004, "Libellé": "Autres (militaires du contingent, non renseignés)", "Effectif": 98000, "Part": 0.4 },
    { "Année": 2009, "Libellé": "Autres (militaires du contingent, non renseignés)", "Effectif": 103600, "Part": 0.4 },
    { "Année": 2014, "Libellé": "Autres (militaires du contingent, non renseignés)", "Effectif": 95100, "Part": 0.4 },
    { "Année": 2019, "Libellé": "Autres (militaires du contingent, non renseignés)", "Effectif": 137300, "Part": 0.5 },
    { "Année": 2024, "Libellé": "Autres (militaires du contingent, non renseignés)", "Effectif": 257500, "Part": 0.9 }
];

let listeMetiersParPcs = {};

// Table de correspondance au cas où metiers.json utilise des noms abrégés
const correspondanceCategories = {
  "Cadres": "Cadres et professions intellectuelles supérieures",
  "Artisans, commerçants": "Artisans, commerçants et chefs d’entreprise",
  "Artisans, commerçants et chefs d'entreprise": "Artisans, commerçants et chefs d’entreprise",
  "Autres": "Autres (militaires du contingent, non renseignés)"
};

d3.json("metiers.json").then(dataMetiers => {
  dataMetiers.forEach(item => {
    // Normalise le nom de la catégorie pour qu'il corresponde à pcs.js
    const nomPcs = correspondanceCategories[item.Catégorie] || item.Catégorie;
    
    if (!listeMetiersParPcs[nomPcs]) {
      listeMetiersParPcs[nomPcs] = [];
    }
    if (!listeMetiersParPcs[nomPcs].includes(item.Libellé)) {
      listeMetiersParPcs[nomPcs].push(item.Libellé);
    }
  });
}).catch(err => console.error("Erreur chargement metiers.json :", err));


// Liste des 7 catégories et palette de 7 couleurs
const categories = [
    "Employés",
    "Professions intermédiaires",
    "Cadres et professions intellectuelles supérieures",
    "Ouvriers",
    "Artisans, commerçants et chefs d’entreprise",
    "Agriculteurs",
    "Autres (militaires du contingent, non renseignés)"
];

const echelleCouleurs = d3.scaleOrdinal()
    .domain(categories)
    .range([
        "#06b6d4", // Cyan / Turquoise (Employés)
        "#10b981", // Vert émeraude (Professions intermédiaires)
        "#8b5cf6", // Violet (Cadres)
        "#2563eb", // Bleu royal (Ouvriers)
        "#f59e0b", // Ambre / Orange (Artisans, commerçants...)
        "#ef4444", // Rouge corail (Agriculteurs)
        "#ec4899"  // Rose magenta (Autres)
    ]);

// légende avec transparence assortie au graphique
let categorieSelectionnee = null; // null = toutes les catégories affichées

const conteneurLegende = d3.select("#legende");
categories.forEach(categorie => {
  const couleur = echelleCouleurs(categorie);
  const element = conteneurLegende.append("div")
    .attr("class", "element-legende")
    .datum(categorie)
    .on("click", function(event, catCliquee) {
      // Si on reclique sur la catégorie déjà isolée, on réaffiche tout
      categorieSelectionnee = (categorieSelectionnee === catCliquee) ? null : catCliquee;

      // Grise les autres éléments dans la légende
      conteneurLegende.selectAll(".element-legende")
        .classed("inactif", d => categorieSelectionnee !== null && d !== categorieSelectionnee);

      mettreAJourGraphique();
    });

  element.append("div")
    .attr("class", "couleur-legende")
    .style("background-color", couleur + "40")
    .style("border-color", couleur);
  element.append("span").text(categorie);
});

// Variables globales du canevas SVG
let estMobile = window.innerWidth <= 768;
let marges, largeur, hauteur, svg, echelleXPoint, echelleXBand, echelleY, groupeGrille, groupeAxeY;
const annees = [2004, 2009, 2014, 2019, 2024];
let modeActuel = "Effectif";

// Création de la bulle flottante cachée par défaut
const bulleInfo = d3.select("body")
  .append("div")
  .attr("class", "bulle-info");

// Cacher la bulle si on clique ailleurs sur la page
d3.select("body").on("click", function(event) {
  const clicSurDonnee = event.target.classList.contains("point-donnee") || event.target.classList.contains("barre-empilee");
  const clicDansBulle = event.target.closest(".bulle-info") !== null;

  if (!clicSurDonnee && !clicDansBulle) {
    bulleInfo.classed("ouverte", false);
    if (svg) {
      svg.selectAll(".point-donnee").attr("r", 5).attr("stroke", "#ffffff").attr("stroke-width", 1.5);
      svg.selectAll(".barre-empilee").attr("stroke", "#ffffff").attr("stroke-width", 1);
    }
  }
});

// Fonction qui construit (ou reconstruit) le SVG selon la taille d'écran
function initialiserCanevas() {
  estMobile = window.innerWidth <= 768;

  // Vide l'ancien SVG s'il existe
  d3.select("#graphique").selectAll("*").remove();

  marges = estMobile
    ? { haut: 15, droite: 15, bas: 35, gauche: 48 }
    : { haut: 15, droite: 30, bas: 35, gauche: 65 };

  largeur = (estMobile ? 380 : 1200) - marges.gauche - marges.droite;
  hauteur = (estMobile ? 440 : 420) - marges.haut - marges.bas;

  svg = d3.select("#graphique")
    .append("svg")
    .attr("viewBox", `0 0 ${largeur + marges.gauche + marges.droite} ${hauteur + marges.haut + marges.bas}`)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .append("g")
    .attr("transform", `translate(${marges.gauche},${marges.haut})`);

  echelleXPoint = d3.scalePoint()
    .domain(annees)
    .range([0, largeur]);

  echelleXBand = d3.scaleBand()
    .domain(annees)
    .range([0, largeur])
    .padding(0.32);

  echelleY = d3.scaleLinear()
    .range([hauteur, 0]);

  groupeGrille = svg.append("g").attr("class", "grille");

  svg.append("g")
    .attr("class", "axe axe-x")
    .attr("transform", `translate(0,${hauteur})`)
    .call(d3.axisBottom(estMobile ? echelleXBand : echelleXPoint).tickFormat(d3.format("d")));

  groupeAxeY = svg.append("g").attr("class", "axe axe-y");
}

// Initialisation au chargement
initialiserCanevas();

// Bascule automatique PC <-> Mobile lors du redimensionnement de la fenêtre
window.addEventListener("resize", () => {
  const nouveauModeMobile = window.innerWidth <= 768;
  if (nouveauModeMobile !== estMobile) {
    initialiserCanevas();
    mettreAJourGraphique();
  }
});

function ouvrirBulle(event, d) {
  if (event) event.stopPropagation();

  const listeMetiers = listeMetiersParPcs[d.Libellé] || [];
  const blocMetiersHtml = listeMetiers.length > 0
    ? `<div class="bulle-metiers">
        <div class="bulle-metiers-titre">Métiers associés :</div>
        ${listeMetiers.map(metier =>
          `<a class="bulle-lien-metier" href="chronologie.html?metier=${encodeURIComponent(metier)}">${metier} →</a>`
        ).join("")}
       </div>`
    : "";

  bulleInfo
    .style("border-left-color", echelleCouleurs(d.Libellé))
    .html(`
      <div class="bulle-titre">${d.Libellé} • ${d.Année}</div>
      <div class="bulle-ligne">
        <span>Effectif :</span>
        <strong>${d.Effectif.toLocaleString("fr-FR")}</strong>
      </div>
      <div class="bulle-ligne">
        <span>Part :</span>
        <strong>${d.Part.toFixed(1).replace(".", ",")} %</strong>
      </div>
      ${blocMetiersHtml}
    `)
    .classed("ouverte", true);

  const largeurBulle = bulleInfo.node().offsetWidth;
  const hauteurBulle = bulleInfo.node().offsetHeight;

  let posX, posY;

  if (estMobile) {
    // Sur mobile : centre la bulle horizontalement pour ne pas dépasser de l'écran
    posX = Math.max(10, (window.innerWidth - largeurBulle) / 2);
    posY = Math.max(10, event.pageY - hauteurBulle - 15);
  } else {
    // Sur PC : à gauche pour 2024, à droite pour les autres années
    posX = (d.Année === 2024)
      ? (event.pageX - largeurBulle - 16)
      : (event.pageX + 16);
    posY = Math.max(10, event.pageY - 35);
  }

  bulleInfo
    .style("left", posX + "px")
    .style("top", posY + "px");
}



// Dessin et animation du graphique (Colonnes Insee sur Mobile / Aires sur PC)
function mettreAJourGraphique() {
  bulleInfo.classed("ouverte", false);

  const categoriesActives = categorieSelectionnee ? [categorieSelectionnee] : categories;
  const donneesFiltrees = donneesBrutes.filter(d => categoriesActives.includes(d.Libellé));

  if (estMobile) {
// mobile 
    // Ordre d'empilement de bas en haut (comme sur le graphique Insee)
    const ordreEmpilement = [...categoriesActives].reverse();

    // Préparation des données par année pour d3.stack()
    const donneesParAnnee = annees.map(annee => {
      const ligne = { Année: annee };
      ordreEmpilement.forEach(cat => {
        const item = donneesFiltrees.find(d => d.Année === annee && d.Libellé === cat);
        ligne[cat] = item ? item[modeActuel] : 0;
      });
      return ligne;
    });

    const stack = d3.stack().keys(ordreEmpilement);
    const seriesEmpilees = stack(donneesParAnnee);

    const maxEmpile = modeActuel === "Part" && !categorieSelectionnee
      ? 100
      : d3.max(seriesEmpilees, couche => d3.max(couche, d => d[1])) * 1.03;

    echelleY.domain([0, maxEmpile]);

    groupeGrille.transition().duration(600)
      .call(d3.axisLeft(echelleY).ticks(5).tickSize(-largeur).tickFormat(""));

    groupeAxeY.transition().duration(600)
      .call(d3.axisLeft(echelleY).ticks(5).tickFormat(d => {
        if (modeActuel === "Part") return `${d} %`;
        return maxEmpile < 1000000 ? `${Math.round(d / 1000)} k` : `${(d / 1000000).toFixed(0)} M`;
      }));

    // Aplatir les segments pour dessiner chaque rectangle individuellement
    const segments = [];
    seriesEmpilees.forEach(couche => {
      couche.forEach(point => {
        const donneeOriginale = donneesFiltrees.find(
          d => d.Année === point.data.Année && d.Libellé === couche.key
        );
        if (donneeOriginale) {
          segments.push({
            ...donneeOriginale,
            y0: point[0],
            y1: point[1]
          });
        }
      });
    });

    const barres = svg.selectAll(".barre-empilee")
      .data(segments, d => `${d.Libellé}-${d.Année}`)
      .join(
        enter => enter.append("rect")
          .attr("class", "barre-empilee")
          .attr("x", d => echelleXBand(d.Année))
          .attr("width", echelleXBand.bandwidth())
          .attr("y", hauteur)
          .attr("height", 0)
          .attr("fill", d => echelleCouleurs(d.Libellé))
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 1)
          .style("cursor", "pointer"),
        update => update,
        exit => exit.transition().duration(300)
          .attr("y", hauteur)
          .attr("height", 0)
          .remove()
      );

    barres.transition().duration(600)
      .attr("x", d => echelleXBand(d.Année))
      .attr("width", echelleXBand.bandwidth())
      .attr("y", d => echelleY(d.y1))
      .attr("height", d => Math.max(0, echelleY(d.y0) - echelleY(d.y1)));

    barres.on("click", function(event, d) {
      svg.selectAll(".barre-empilee").attr("stroke", "#ffffff").attr("stroke-width", 1);
      d3.select(this).attr("stroke", "#111827").attr("stroke-width", 2.5);
      ouvrirBulle(event, d);
    });

  } else {
    // VERSION PC - aires

    const valeurMax = d3.max(donneesFiltrees, d => d[modeActuel]);
    echelleY.domain([0, valeurMax * 1.05]);

    groupeGrille.transition().duration(600)
      .call(d3.axisLeft(echelleY).ticks(6).tickSize(-largeur).tickFormat(""));

    groupeAxeY.transition().duration(600)
      .call(d3.axisLeft(echelleY).ticks(6).tickFormat(d => {
        if (modeActuel === "Part") return `${d} %`;
        return valeurMax < 1000000 ? `${Math.round(d / 1000)} k` : `${(d / 1000000).toFixed(1)} M`;
      }));

    const donneesParCategorie = categoriesActives.map(cat => ({
      cle: cat,
      valeurs: donneesFiltrees.filter(d => d.Libellé === cat)
    }));

    const aire = d3.area()
      .x(d => echelleXPoint(d.Année))
      .y0(hauteur)
      .y1(d => echelleY(d[modeActuel]))
      .curve(d3.curveCatmullRom.alpha(0.5));

    svg.selectAll(".couche-aire")
      .data(donneesParCategorie, d => d.cle)
      .join(
        enter => enter.append("path")
          .attr("class", "couche-aire")
          .attr("fill", d => echelleCouleurs(d.cle))
          .attr("fill-opacity", 0)
          .attr("stroke", d => echelleCouleurs(d.cle))
          .attr("stroke-width", 2.5)
          .attr("d", d => aire(d.valeurs))
          .call(enter => enter.transition().duration(600).attr("fill-opacity", 0.25)),
        update => update
          .call(update => update.transition().duration(600)
            .attr("fill-opacity", 0.25)
            .attr("d", d => aire(d.valeurs))),
        exit => exit.transition().duration(300)
          .attr("fill-opacity", 0)
          .attr("stroke-opacity", 0)
          .remove()
      );

    const points = svg.selectAll(".point-donnee")
      .data(donneesFiltrees, d => `${d.Libellé}-${d.Année}`)
      .join(
        enter => enter.append("circle")
          .attr("class", "point-donnee")
          .attr("cx", d => echelleXPoint(d.Année))
          .attr("cy", d => echelleY(d[modeActuel]))
          .attr("r", 0)
          .attr("fill", d => echelleCouleurs(d.Libellé))
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 1.5),
        update => update,
        exit => exit.transition().duration(300)
          .attr("r", 0)
          .remove()
      );

    points.transition().duration(600)
      .attr("cx", d => echelleXPoint(d.Année))
      .attr("cy", d => echelleY(d[modeActuel]))
      .attr("r", 5);

    points.on("click", function(event, d) {
      svg.selectAll(".point-donnee").attr("r", 5).attr("stroke", "#ffffff").attr("stroke-width", 1.5);
      d3.select(this).attr("r", 8).attr("stroke", "#111827").attr("stroke-width", 2.5);
      ouvrirBulle(event, d);
    });
  }
}



mettreAJourGraphique();

// bouton de bascule Effectif / %
d3.select("#bouton-bascule").on("click", function () {
    modeActuel = (modeActuel === "Effectif") ? "Part" : "Effectif";

    d3.select(this).text(
        modeActuel === "Effectif" ? "Afficher l'évolution en %" : "Afficher les effectifs"
    );

    d3.select("#titre-graphique").text(
        modeActuel === "Effectif"
            ? "Effectifs des individus par classe socio-professionnelle tous les 5 ans de 2004 à 2024"
            : "Part de la classe socio-professionnelle parmi les pcs tous les 5 ans de 2004 à 2024"
    );

    mettreAJourGraphique();
});
