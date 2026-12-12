const container = d3.select("#timeline-viz");
let savedData = [];
let savedMetier = "";

const photosMetiers = {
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

const descriptionsMetiers = {
  "Eleveurs": "Professionnels assurant la reproduction, l'alimentation et les soins d'animaux d'élevage (bovins, ovins, porcins, volailles) pour la production agricole.",
  "Viticulteurs, arboriculteurs": "Exploitants spécialisés dans la culture de la vigne (production de raisin et de vin) ou des arbres fruitiers.",
  "Ouvriers de la métallurgie, du verre, de la céramique et des matériaux de construction": "Opérateurs assurant la transformation des métaux, la fabrication du verre, de la céramique ou des matériaux destinés au bâtiment.",
  "Ouvriers, techniciens et agents de maîtrise du textile et du cuir": "Professionnels intervenant dans la fabrication, la coupe, l'assemblage et le contrôle qualité des tissus, vêtements et articles en cuir.",
  "Ouvriers de la manutention": "Agents chargés du chargement, déchargement, tri, stockage et acheminement des marchandises en entrepôt ou sur plateforme logistique.",
  "Secrétaires": "Collaborateurs assurant l'accueil, la gestion des appels, la rédaction de courriers, l'organisation d'agendas et le suivi administratif courant.",
  "Employés administratifs d'entreprise et d'administration publique": "Agents chargés de la saisie, du traitement de dossiers, de la comptabilité de base et de la gestion administrative au sein d'organisations privées ou publiques.",
  "Chefs de projet et directeurs de service informatique": "Responsables de la conception, du pilotage et du déploiement des projets numériques ainsi que de l'encadrement des équipes informatiques.",
  "Experts et consultants en systèmes d'information": "Spécialistes qui analysent les besoins numériques des entreprises, conçoivent des architectures logicielles et accompagnent leur transformation digitale.",
  "Ingénieurs et cadres d'étude, recherche et développement (industrie)": "Cadres scientifiques et techniques qui conçoivent, testent et optimisent les produits, matériaux ou procédés industriels de demain.",
  "Vendeurs": "Professionnels de la relation client chargés d'accueillir, conseiller et conclure des ventes en magasin ou en espace commercial.",
  "Hôtellerie, restauration, alimentation": "Professionnels assurant l'hébergement, la préparation culinaire, le service en salle et les métiers de bouche.",
  "Bouchers, charcutiers, boulangers": "Artisans et commerçants spécialisés dans la préparation et la vente de viandes, charcuteries, pains et viennoiseries.",
  "Coiffeurs": "Professionnels de l'esthétique capillaire réalisant coupes, colorations, soins et coiffages en salon ou à domicile.",
  "Infirmiers et sages-femmes": "Professionnels de santé dispensant des soins médicaux sur prescription ou assurant le suivi médical des grossesses et des accouchements.",
  "Enseignants": "Professionnels de l'éducation chargés de transmettre des savoirs et d'accompagner les élèves de l'école primaire à l'enseignement supérieur."
};

window.addEventListener("resize", () => {
  if (savedMetier) renderTimeline(savedMetier);
});

d3.json("metiers.json").then(allData => {
  savedData = allData;
  const listeMetiers = [...new Set(allData.map(d => d.Libellé))];

  const select = d3.select("#metier-select");
  select.selectAll("option")
    .data(listeMetiers)
    .join("option")
    .attr("value", d => d)
    .text(d => {
      const info = allData.find(item => item.Libellé === d);
      return `${d} (${info.Catégorie})`;
    });

  const urlParams = new URLSearchParams(window.location.search);
  const metierUrl = urlParams.get("metier");
  const metierInitial = listeMetiers.includes(metierUrl) ? metierUrl : listeMetiers[0];
  
  select.property("value", metierInitial);
  renderTimeline(metierInitial);

  select.on("change", function() {
    const nouveauMetier = this.value;
    const newUrl = `${window.location.pathname}?metier=${encodeURIComponent(nouveauMetier)}`;
    window.history.pushState({}, "", newUrl);
    renderTimeline(nouveauMetier);
  });
}).catch(error => {
  console.error("Erreur de chargement du JSON :", error);
});

function renderTimeline(nomMetier) {
  savedMetier = nomMetier;

  const data = savedData
    .filter(d => d.Libellé === nomMetier && d.Année >= 2004 && d.Année <= 2024 && d.Année % 2 === 0)
    .sort((a, b) => a.Année - b.Année);

  const first = data[0];
  const last = data[data.length - 1];

  d3.select("#view-hover").classed("hidden", true);
  d3.select("#view-default").classed("hidden", false);

  const photoSrc = photosMetiers[nomMetier] || "img/default-metier.jpg";
  d3.select("#metier-photo")
    .attr("src", photoSrc)
    .attr("alt", `Illustration : ${nomMetier}`);

  d3.select("#secteur-badge")
    .text(`Secteur : ${first.Secteur}`)
    .attr("class", `badge secteur-${first.Secteur}`);

  d3.select("#secteur-badge-mobile")
    .text(`Secteur : ${first.Secteur}`)
    .attr("class", `badge mobile-badge secteur-${first.Secteur}`);

  const defMetier = descriptionsMetiers[nomMetier] || "";
  const texteDescription = `${defMetier} Appartenant au groupe des « ${first.Catégorie} », ils représentent ${last.Effectif.toLocaleString("fr-FR")} actifs en France en ${last.Année}.`;
  d3.select("#desc-default").text(texteDescription);

  const evolRaw = ((last.Effectif - first.Effectif) / first.Effectif) * 100;
  const isPositive = evolRaw >= 0;
  const evolFormatted = Math.abs(evolRaw).toFixed(1).replace(".", ",");
  const sign = isPositive ? "+" : "-";
  const iconPath = isPositive ? "img/trending_up.svg" : "img/trending_down.svg";

  d3.select("#trend-text").html(
    `<span class="trend-line">En <img src="${iconPath}" alt="${isPositive ? 'hausse' : 'baisse'}" class="trend-icon"> de ` +
    `<span class="blue-text">${sign}${evolFormatted}%</span></span>` +
    `depuis <span class="blue-text">${first.Année}</span>`
  );

  d3.select("#trend-text-mobile").html(
    `<span class="trend-line">En <img src="${iconPath}" alt="${isPositive ? 'hausse' : 'baisse'}" class="trend-icon"> de ` +
    `<span class="blue-text">${sign}${evolFormatted}%</span></span>` +
    `depuis <span class="blue-text">${first.Année}</span>`
  );


  container.selectAll("*").remove();

  const extent = d3.extent(data, d => d.Effectif);
  const colorScale = d3.scaleLinear().domain(extent).range(["#d9e2ff", "#111827"]);

  if (window.innerWidth > 768) {
    // VERSION PC (Frise horizontale)
    const width = 1300, height = 270, marginX = 75;
    const centerY = height / 2 - 15;
    const svg = container.append("svg").attr("viewBox", `0 0 ${width} ${height}`);

    svg.append("line")
      .attr("x1", marginX - 55).attr("x2", width - marginX + 55)
      .attr("y1", centerY).attr("y2", centerY)
      .attr("stroke", "#161b26").attr("stroke-width", 4).attr("stroke-linecap", "round");

    const xScale = d3.scalePoint().domain(data.map(d => d.Année)).range([marginX, width - marginX]).padding(0);
    const radiusScale = d3.scaleSqrt().domain(extent).range([22, 54]);

    svg.append("g").selectAll("circle")
      .data(data).join("circle")
      .attr("class", "bubble")
      .attr("cx", d => xScale(d.Année)).attr("cy", centerY)
      .attr("r", d => radiusScale(d.Effectif))
      .attr("fill", d => colorScale(d.Effectif))
      .on("mouseenter", (event, d) => {
        d3.select("#view-default").classed("hidden", true);
        d3.select("#view-hover").classed("hidden", false);
        d3.select("#hover-effectif").text(d.Effectif.toLocaleString("fr-FR"));
        d3.select("#hover-libelle").text("actifs");
        d3.select("#hover-annee").text(`En ${d.Année}`);
      })
      .on("mouseleave", () => {
        d3.select("#view-hover").classed("hidden", true);
        d3.select("#view-default").classed("hidden", false);
      });

    svg.append("g").selectAll("text")
      .data(data).join("text")
      .attr("class", "year-label")
      .attr("x", d => xScale(d.Année)).attr("y", height - 15)
      .text(d => d.Année);

  } else {
    // VERSION MOBILE (Frise verticale + barres horizontales)
    const width = 380, height = 640, marginY = 55, centerX = 165;
    const svg = container.append("svg").attr("viewBox", `0 0 ${width} ${height}`);

    // Repères d'angles en croix
    [
      { x: 35, y: 20, dx: 1, dy: 1 },
      { x: width - 35, y: 20, dx: -1, dy: 1 },
      { x: 35, y: height - 20, dx: 1, dy: -1 },
      { x: width - 35, y: height - 20, dx: -1, dy: -1 }
    ].forEach(c => {
      svg.append("path")
        .attr("d", `M ${c.x - 10 * c.dx} ${c.y} H ${c.x + 22 * c.dx} M ${c.x} ${c.y - 10 * c.dy} V ${c.y + 22 * c.dy}`)
        .attr("stroke", "#262b40").attr("stroke-width", 6).attr("fill", "none");
    });

    // Flèche verticale centrale
    svg.append("line")
      .attr("x1", centerX).attr("x2", centerX)
      .attr("y1", marginY - 25).attr("y2", height - marginY + 30)
      .attr("stroke", "#161b26").attr("stroke-width", 2);

    svg.append("path")
      .attr("d", `M ${centerX - 5} ${height - marginY + 24} L ${centerX} ${height - marginY + 32} L ${centerX + 5} ${height - marginY + 24}`)
      .attr("stroke", "#161b26").attr("stroke-width", 2).attr("fill", "none");

    const yScale = d3.scalePoint().domain(data.map(d => d.Année)).range([marginY, height - marginY]).padding(0);
    const radiusScale = d3.scaleSqrt().domain(extent).range([10, 26]);
    const barScale = d3.scaleLinear().domain([0, extent[1]]).range([20, 145]);

    // Barres horizontales bleues à droite
    // Groupe des étiquettes blanches arrondies à droite des bulles
    const badgeGroup = svg.append("g")
      .selectAll("g")
      .data(data)
      .join("g")
      .attr("transform", d => `translate(${centerX + 42}, ${yScale(d.Année)})`);

    // Fond blanc arrondi (pilule)
    badgeGroup.append("rect")
      .attr("x", 0)
      .attr("y", -14)
      .attr("width", 110)
      .attr("height", 28)
      .attr("rx", 14) // Coins bien arrondis
      .attr("fill", "#ffffff")
      .style("filter", "drop-shadow(0px 2px 4px rgba(22, 27, 38, 0.12))");

    // Texte de l'effectif à l'intérieur
    badgeGroup.append("text")
      .attr("x", 55) // Centré horizontalement dans le rectangle de 110px
      .attr("y", 5)  // Centré verticalement
      .attr("text-anchor", "middle")
      .attr("font-size", "13px")
      .attr("font-weight", "800")
      .attr("fill", "#161b26")
      .text(d => d.Effectif.toLocaleString("fr-FR"));

    // Bulles centrales (sans écouteur au clic sur mobile)
    svg.append("g").selectAll("circle")
      .data(data).join("circle")
      .attr("class", "bubble")
      .attr("cx", centerX)
      .attr("cy", d => yScale(d.Année))
      .attr("r", d => radiusScale(d.Effectif))
      .attr("fill", d => colorScale(d.Effectif));


    // Dates à gauche
    svg.append("g").selectAll("text")
      .data(data).join("text")
      .attr("x", centerX - 65).attr("y", d => yScale(d.Année) + 5)
      .attr("font-size", "13px").attr("font-weight", "800")
      .attr("fill", "#161b26").attr("text-anchor", "end")
      .text(d => d.Année);
  }
}
