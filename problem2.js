function onlyCharacter(str) {
    // You have to write your code here
    let input = str;
    if (typeof input !== "string") {
        return "Invalid"
    } else {
        let letter = input.replaceAll(" ", "");
        letter = letter.toUpperCase();
        return letter;
    }

}
// let upperCase = onlyCharacter("  h e llo wor   ld" )
// console.log(upperCase);