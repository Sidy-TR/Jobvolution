// Job’Volution – script commun
// Marque le lien de navigation de la page courante (manipulation du DOM uniquement).

var liens = document.querySelectorAll(".main-nav a");
var pageCourante = window.location.pathname.split("/").pop();

for (var i = 0; i < liens.length; i++) {
  if (liens[i].getAttribute("href") === pageCourante) {
    liens[i].setAttribute("aria-current", "page");
  }
}
