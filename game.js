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

function getHumanChoice() {
    const reponse = prompt("pierre, feuille, ciseaux ?");
    return reponse;
}

function playGame() { // la GRANDE boîte : la partie
    let humanScore = 0; // score humain, DEDANS
    let computerScore = 0; // score ordi, DEDANS

    function playRound(choixHumain, choixOrdinateur) {
        if (choixHumain === choixOrdinateur) {
            console.log("EGALITE 🧑");
            return;
        }
        if (
            (choixHumain === "pierre" && choixOrdinateur === "ciseaux") ||
            (choixHumain === "ciseaux" && choixOrdinateur === "feuille") ||
            (choixHumain === "feuille" && choixOrdinateur === "pierre")
        ) {
            humanScore = humanScore + 1;
            console.log("Victoire 😎");
        } else {
            computerScore = computerScore + 1;
            console.log("Desolé 😒");
        }

    }

    playRound(getHumanChoice(), getComputerChoice()); // tour 1
    playRound(getHumanChoice(), getComputerChoice()); // tour 2
    playRound(getHumanChoice(), getComputerChoice()); // tour 3
    playRound(getHumanChoice(), getComputerChoice()); // tour 4
    playRound(getHumanChoice(), getComputerChoice()); // tour 5


    if (humanScore > computerScore) {
        console.log("TU gagnes la partie ! 🏆");
    } else if (computerScore > humanScore) {
        console.log("L'ordinateur gagne 🤖");
    } else {
        console.log("Égalité parfaite 🤝")
    }
}
playGame();