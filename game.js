let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choix = Math.floor(Math.random() * 3);
    if (choix === 0) {
        return "pierre";
    }
    if (choix === 1) {
        return "feuille";
    }
    return "ciseaux";
}

function playRound(choixHumain, choixOrdinateur) {
    if (choixHumain === choixOrdinateur) {
        ecran.textContent = "Egalité 🧑";
        return;
    }
    if (
        (choixHumain === "pierre" && choixOrdinateur === "ciseaux") ||
        (choixHumain === "ciseaux" && choixOrdinateur === "feuille") ||
        (choixHumain === "feuille" && choixOrdinateur === "pierre")
    ) {
        humanScore = humanScore + 1;
        ecran.textContent = "Victoire 😎";
    } else {
        computerScore = computerScore + 1;
        ecran.textContent = "Desolé 😒";
    }

}

function afficherScore() {
    zoneScore.textContent = "Toi : " + humanScore + " | Ordinateur : " + computerScore;
}

const boutonPierre = document.querySelector('#pierre');
boutonPierre.addEventListener('click', function () {
    playRound('pierre', getComputerChoice());
    afficherScore();
});
const boutonPapier = document.querySelector('#papier');
boutonPapier.addEventListener('click', function () {
    playRound('feuille', getComputerChoice());
    afficherScore();
})
const boutonCiseaux = document.querySelector('#ciseaux');
boutonCiseaux.addEventListener('click', function () {
    playRound('ciseaux', getComputerChoice());
    afficherScore();
})
const ecran = document.querySelector('#resultats');
const zoneScore = document.querySelector('#score');
afficherScore();