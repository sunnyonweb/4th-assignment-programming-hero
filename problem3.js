function bestTeam(player1, player2) {
    if (typeof player1 !== "object" || typeof player2 !== "object") {
        return "Invalid";
    }

    let player1Fare = player1.foul + player1.cardR + player1.cardY;
    let player2Fare = player2.foul + player2.cardR + player2.cardY;

    if (player1Fare < player2Fare) {
        return player1.name;
    } else if (player2Fare < player1Fare) {
        return player2.name;
    } else {
        return "Tie";
    }
}

// let best = bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 },"France")
// console.log(best)