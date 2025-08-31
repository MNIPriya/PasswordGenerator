// Create 4 variables for each type
const lowercaseletter = "abcdefghijklmnopqrstuvwxyz";
const uppercaseletter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*(+_-)<>/;?";

// Fetch element IDs
const lengthEl = document.getElementById("length");
const lowercaseEl = document.getElementById("lowercase");
const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const passwordEl = document.getElementById("password");

// Set the listener to generate the password
generateBtn.addEventListener("click", function () {
    const length = parseInt(lengthEl.value);
    let characters = "";
    let password = "";

    if (lowercaseEl.checked) {
        characters += lowercaseletter;
    }
    if (uppercaseEl.checked) {
        characters += uppercaseletter;
    }
    if (numbersEl.checked) {
        characters += numbers;
    }
    if (symbolsEl.checked) {
        characters += symbols;
    }

    if (characters.length === 0) {
        alert("Please select at least one character type!");
        return;
    }

    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    passwordEl.value = password;
});
