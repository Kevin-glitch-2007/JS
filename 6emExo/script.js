// Tableau des produits
const products = [
  { name: "Riz", price: 2500, stock: 100 },
  { name: "Huile", price: 7000, stock: 100 },
  { name: "Sucre", price: 3000, stock: 100}
];

function acheterProduit() {

    // Demander le nom du produit
    let productName = prompt("Entrez le nom du produit (Riz, Huile, Sucre) :");

    // Vérifier si l'utilisateur a annulé
    if (!productName) {
        alert(" Aucun produit saisi.");
        return;
    }

    // Chercher le produit dans le tableau
    let product = products.find(p => 
        p.name.toLowerCase() === productName.toLowerCase()
    );

    // Vérifier si le produit existe
    if (!product) {
        alert(" Produit introuvable.");
        return;
    }

    // Demander la quantité
    let quantityInput = prompt("Entrez la quantité :");
    let quantity = Number(quantityInput);

    // Vérifier si la quantité est valide
    if (isNaN(quantity) || quantity <= 0) {
        alert(" Quantité invalide.");
        return;
    }

    // Vérifier le stock
    if (quantity > product.stock) {
        alert(" Stock insuffisant. Stock disponible : " + product.stock);
        return;
    }

    // Calcul du prix total
    let total = product.price * quantity;

    // Mise à jour du stock
    product.stock -= quantity;

    // Affichage du résultat
    alert(
        " Achat réussi !\n" +
        "Produit : " + product.name + "\n" +
        "Quantité : " + quantity + "\n" +
        "Total : " + total + " Ar\n" +
        "Stock restant : " + product.stock
    );
}