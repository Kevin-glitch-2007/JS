function verifierAge() {

    // Récupérer la valeur entrée
    let ageInput = document.getElementById("age").value;

    // Convertir en nombre
    let age = Number(ageInput);

    let resultat = document.getElementById("resultat");

    // Vérifier si ce n'est pas un nombre
    if (isNaN(age) || ageInput.trim() === "") {
        resultat.textContent = " Erreur : veuillez entrer un nombre valide.";
        return;
    }

    // Conditions
    if (age < 13) {
        resultat.textContent = " Catégorie : Enfant";
    } 
    else if (age >= 13 && age <= 17) {
        resultat.textContent = " Catégorie : Ado";
    } 
    else if (age >= 18 && age <= 64) {
        resultat.textContent = " Catégorie : Adulte";
    } 
    else {
        resultat.textContent = " Catégorie : Senior";
    }
}