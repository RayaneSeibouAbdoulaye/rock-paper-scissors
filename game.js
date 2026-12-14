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
    if (humanScore >= 5 || computerScore >= 5) {
        return;
    }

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
    verifierFin();
});
const boutonPapier = document.querySelector('#papier');
boutonPapier.addEventListener('click', function () {
    playRound('feuille', getComputerChoice());
    afficherScore();
    verifierFin();
})
const boutonCiseaux = document.querySelector('#ciseaux');
boutonCiseaux.addEventListener('click', function () {
    playRound('ciseaux', getComputerChoice());
    afficherScore();
    verifierFin();
})
const ecran = document.querySelector('#resultats');
const zoneScore = document.querySelector('#score');
afficherScore();

const boutonRejouer = document.querySelector('#rejouer');
boutonRejouer.addEventListener('click', function () {
    rejouer();
});

function verifierFin() {
    if (humanScore >= 5) {
        ecran.textContent = "TU GAGNES LA PARTIE 🏆";
    } else if (computerScore >= 5) {
        ecran.textContent = "L'ORDINATEUR GAGNE 🤖";
    }
}

function rejouer() {
    humanScore = 0;
    computerScore = 0;
    ecran.textContent = "Nouvelle partie !";
    afficherScore();
}