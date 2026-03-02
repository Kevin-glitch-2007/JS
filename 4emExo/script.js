function fizzBuzzLoop() {

    // Récupérer la valeur entrée
    let input = document.getElementById("number").value;

    // Conversion en nombre
    let number = Number(input);

    let resultat = document.getElementById("resultat");

    // Réinitialiser l'affichage
    resultat.innerHTML = "";

    // Vérification si ce n'est pas un nombre ou vide
    if (isNaN(number) || input.trim() === "") {
        resultat.textContent = " Erreur : veuillez entrer un nombre valide.";
        return;
    }

    // Vérifier si le nombre est positif
    if (number < 1) {
        resultat.textContent = " Entrez un nombre supérieur ou égal à 1.";
        return;
    }

    // Boucle de 1 jusqu'au nombre
    for (let i = 1; i <= number; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            resultat.innerHTML += "FizzBuzz <br>";
        }
        else if (i % 3 === 0) {
            resultat.innerHTML += "Fizz <br>";
        }
        else if (i % 5 === 0) {
            resultat.innerHTML += "Buzz <br>";
        }
        else {
            resultat.innerHTML += i + " <br>";
        }
    }
}