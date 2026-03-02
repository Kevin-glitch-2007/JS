// Sélection 
const input1 = document.getElementById("num1")
const input2 = document.getElementById("num2")
const bouton = document.getElementById("btnCalculer")
const resultat = document.getElementById("resultat")

// Ajouter event
bouton.addEventListener("click", function () {

  //valeurs en nombres
  const nombre1 = Number(input1.value)
  const nombre2 = Number(input2.value)

  // Vérification
  if (isNaN(nombre1) || isNaN(nombre2)) {
    resultat.textContent = "❌ Erreur : veuillez entrer des nombres valides."
    return
  }

  // Calculs
  const somme = nombre1 + nombre2
  const produit = nombre1 * nombre2
  const moyenne = somme / 2

  // Affichage
  resultat.innerHTML =
    "Somme : " + somme + "<br>" +
    "Produit : " + produit + "<br>" +
    "Moyenne : " + moyenne
})