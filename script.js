// Jeu de devinette : nombre entre 1 et 10

// Générer un nombre aléatoire entre 1 et 10
let nombreMystere = Math.floor(Math.random() * 10) + 1;
let tentative = 0;
let trouve = false;

console.log("Un nombre entre 1 et 10 a été choisi. Essayez de le deviner !");

while (!trouve) {
  // Demander une proposition à l'utilisateur
  let proposition = parseInt(prompt("Entrez un nombre entre 1 et 10 :"));
  tentative++;

  if (proposition === nombreMystere) {
    console.log("Bravo 🎉 ! Vous avez trouvé le nombre " + nombreMystere + " en " + tentative + " tentative(s).");
    trouve = true;
  } else if (proposition < nombreMystere) {
    console.log("Le nombre mystère est plus grand que " + proposition + ".");
  } else if (proposition > nombreMystere) {
    console.log("Le nombre mystère est plus petit que " + proposition + ".");
  } else {
    console.log("Veuillez entrer un nombre valide !");
  }
}