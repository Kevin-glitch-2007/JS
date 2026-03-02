function fizzBuzz() {

    // Récupération
    let input = document.getElementById("number").value;

    // Convertion
    let number = Number(input);

    let resultat = document.getElementById("resultat");

    // Vérification si ce n'est pas un nombre ou pas
    if (isNaN(number) || input.trim() === "") {
        resultat.textContent = " Erreur : veuillez entrer un nombre valide.";
        return;
    }

    // Conditions FizzBuzz
    if (number % 3 === 0 && number % 5 === 0) {
        resultat.textContent = "FizzBuzz";
    } 
    else if (number % 3 === 0) {
        resultat.textContent = "Fizz";
    } 
    else if (number % 5 === 0) {
        resultat.textContent = "Buzz";
    } 
    else {
        resultat.textContent = number;
    }
}