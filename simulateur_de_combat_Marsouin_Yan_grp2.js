let personnage1 = {
    nom : "Tartaros",
    pv : 100,
    atk : 20,
    precision : 0.5
}

let personnage2 = {
    nom : "Tortank",
    pv : 200,
    atk : 10,
    precision : 0.75
}

let round = 0

function Attaquer(personnage1,personnage2){
    

    if  (personnage1.precision <= Precision()){
        personnage2.pv -= personnage1.atk
        console.log(`L'attaque de ${personnage1.nom} a réussi! `)
    }
    else{console.log(`L'attaque de ${personnage1.nom} a échoué! `)}


    if (personnage2.precision <= Precision()){
        personnage1.pv -= personnage2.atk
        console.log(`L'attaque de ${personnage2.nom} a réussi! `)  }
    else{console.log(`L'attaque de ${personnage2.nom} a échoué! `)}

    round += 1
    console.log(`round n°${round}: il reste ${personnage1.pv} pv à ${personnage1.nom} et ${personnage2.pv} pv à ${personnage2.nom}`)

    return personnage1.pv, personnage2.pv,round
}

function Precision(){

    a = Math.random()

    return a
}

while (personnage1.pv > 0 && personnage2.pv > 0){

    Attaquer(personnage1,personnage2)
}

if (personnage1.pv == 0){ console.log(personnage2.nom,"a gagné")}
else if (personnage2.pv == 0){ console.log(personnage1.nom,"a gagné")}