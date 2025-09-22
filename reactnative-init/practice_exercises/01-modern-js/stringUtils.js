function capitalize(word) {
    if (word.length === 0) {
        return ""; 
    }
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseString(word){
    if (word.length === 0) {
        return ""; 
    }
    return word.split("").reverse().join("");
}

function isPalindrome(word){
    return word === word.split("").reverse().join("");
}

function countVowels(word) {
    let numVowels = 0;
    for (let i = 0; i < word.length; i++) {
        const ch = word[i].toLowerCase();
        if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
            numVowels++;
        }
    }
    return numVowels;
}

export { capitalize, reverseString, isPalindrome, countVowels };