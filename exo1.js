function calculIMC() {
    
    let taille = document.getElementById("taille").value;
    let poids = document.getElementById("poids").value;

    
    let imc = poids / (taille * taille);
    imc = imc.toFixed(2); 

    
    let interpretation = "";
    if (imc < 18.5) {
        interpretation = "Maigreur";
    } else if (imc < 25) {
        interpretation = "Corpulence normale";
    } else if (imc < 30) {
        interpretation = "Surpoids";
    } else {
        interpretation = "Obésité";
    }

   
    document.getElementById("resultat").innerHTML = 
        "Votre IMC est : " + imc + "<br>" + interpretation;
}



