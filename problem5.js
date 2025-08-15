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
// console.log(resultReport(100));