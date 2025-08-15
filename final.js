

function totalFine( fare ) {
        
        if (fare > 0  ){
            fare = fare + fare*20/100 + 30 ;
        }
        else {
            fare = 'Invalid'
        }
        return fare;
}

function onlyCharacter(str) {
    let input = str;
    if (typeof input !== "string") {
        return "Invalid"
    } else {
        let letter = input.replaceAll(" ", "");
        letter = letter.toUpperCase();
        return letter;
    }
}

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

function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}

function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid"
    }
    if (marks.length === 0) {
        return {
            total : 0,
            pass: 0,
            fail: 0,
        }
    }

    let total = 0, pass = 0, fail = 0;
    for (let mark of marks) {
        total = total += mark;

        if (mark >= 40) {
            pass++;
        } else {
            fail++;
        }
    }
    let avarage = Math.round(total / marks.length); 

    return {
        finalScore: avarage,
        pass: pass,
        fail: fail,
    };
}

