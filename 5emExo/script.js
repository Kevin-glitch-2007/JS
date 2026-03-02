
// Fonction qui retourne Fizz, Buzz, FizzBuzz ou le nombre
function checkFizzBuzz(n) {

    if (n % 3 === 0 && n % 5 === 0) {
        return "FizzBuzz";
    }
    else if (n % 3 === 0) {
        return "Fizz";
    }
    else if (n % 5 === 0) {
        return "Buzz";
    }
    else {
        return n;
    }
}

function fizzBuzzLoop() {

    let input = document.getElementById("number").value;
    let number = Number(input);
    let resultat = document.getElementById("resultat");

    resultat.innerHTML = "";

    // Vérification si ce n'est pas un nombre
    if (isNaN(number) || input.trim() === "") {
        resultat.textContent = " Erreur : veuillez entrer un nombre valide.";
        return;
    }

    if (number < 1) {
        resultat.textContent = " Entrez un nombre supérieur ou égal à 1.";
        return;
    }

    // Boucle de 1 jusqu’au nombre
    for (let i = 1; i <= number; i++) {

        // Appel de la fonction checkFizzBuzz
        resultat.innerHTML += checkFizzBuzz(i) + "<br>";
    }
}