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

console.log(getComputerChoice());


function getHumanChoice() {
    const reponse = prompt("pierre,feuille,ciseaux ?");
    return reponse;
}
console.log(getHumanChoice())
