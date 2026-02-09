// DOM Elements
const fullNameInput = document.getElementById('fullName');
const yearLevelSelect = document.getElementById('yearLevel');
const courseSelect = document.getElementById('course');
const shiftNInput = document.getElementById('shiftN');
const combineBtn = document.getElementById('combineBtn');
const encryptBtn = document.getElementById('encryptBtn');
const decryptBtn = document.getElementById('decryptBtn');
const combinedTextDisplay = document.getElementById('combinedText');
const encryptedTextDisplay = document.getElementById('encryptedText');
const decryptedTextDisplay = document.getElementById('decryptedText');

// Global variables to store the combined text and shift value
let combinedPlaintext = '';
let currentShiftValue = 3; // Default value

// Step 1: Combine the input information
function combineInformation() {
    const fullName = fullNameInput.value.trim();
    const yearLevel = yearLevelSelect.value;
    const course = courseSelect.value;
    const shiftN = parseInt(shiftNInput.value);

    // Validate inputs
    if (!fullName) {
        alert('Please enter your full name');
        fullNameInput.focus();
        return;
    }

    if (!yearLevel) {
        alert('Please select your year level');
        yearLevelSelect.focus();
        return;
    }

    if (!course) {
        alert('Please select your course');
        courseSelect.focus();
        return;
    }

    if (isNaN(shiftN) || shiftN < 1 || shiftN > 25) {
        alert('Please enter a valid shift key N between 1 and 25');
        shiftNInput.focus();
        return;
    }

    // Store the shift value
    currentShiftValue = shiftN;

    // Combine as per format: FULL NAME | YEAR | COURSE
    combinedPlaintext = `${fullName.toUpperCase()} | ${yearLevel} | ${course}`;

    // Display the combined plaintext
    combinedTextDisplay.innerHTML = `<p class="combined-result">${combinedPlaintext}</p>`;

    // Reset ciphertext outputs
    encryptedTextDisplay.innerHTML = '<p class="placeholder">Encrypted result will appear here</p>';
    decryptedTextDisplay.innerHTML = '<p class="placeholder">Decrypted result will appear here</p>';

    // Enable encryption/decryption buttons
    encryptBtn.disabled = false;
    decryptBtn.disabled = false;
}

// Step 2: Caesar Cipher encryption function
function caesarCipherEncrypt(text, shift) {
    let result = '';

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        // Check if character is an uppercase letter (A-Z)
        if (char.match(/[A-Z]/)) {
            // Get ASCII code and shift it
            let charCode = char.charCodeAt(0);
            // Shift uppercase letters
            let shiftedCode = ((charCode - 65 + shift) % 26) + 65;
            result += String.fromCharCode(shiftedCode);
        }
        // Check if character is a lowercase letter (a-z)
        else if (char.match(/[a-z]/)) {
            // Get ASCII code and shift it
            let charCode = char.charCodeAt(0);
            // Shift lowercase letters
            let shiftedCode = ((charCode - 97 + shift) % 26) + 97;
            result += String.fromCharCode(shiftedCode);
        }
        // For non-alphabetic characters (spaces, numbers, symbols), keep as-is
        else {
            result += char;
        }
    }

    return result;
}

// Step 3: Caesar Cipher decryption function
function caesarCipherDecrypt(text, shift) {
    // Decryption is just encryption with a negative shift
    let result = '';

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        // Check if character is an uppercase letter (A-Z)
        if (char.match(/[A-Z]/)) {
            // Get ASCII code and shift it backward
            let charCode = char.charCodeAt(0);
            // Shift uppercase letters backward (handle negative modulo)
            let shiftedCode = ((charCode - 65 - shift) % 26);
            if (shiftedCode < 0) shiftedCode += 26; // Handle negative values
            shiftedCode += 65;
            result += String.fromCharCode(shiftedCode);
        }
        // Check if character is a lowercase letter (a-z)
        else if (char.match(/[a-z]/)) {
            // Get ASCII code and shift it backward
            let charCode = char.charCodeAt(0);
            // Shift lowercase letters backward (handle negative modulo)
            let shiftedCode = ((charCode - 97 - shift) % 26);
            if (shiftedCode < 0) shiftedCode += 26; // Handle negative values
            shiftedCode += 97;
            result += String.fromCharCode(shiftedCode);
        }
        // For non-alphabetic characters (spaces, numbers, symbols), keep as-is
        else {
            result += char;
        }
    }

    return result;
}

// Step 4: Encrypt the combined text
function encryptText() {
    if (!combinedPlaintext) {
        alert('Please combine your information first');
        return;
    }

    const encryptedText = caesarCipherEncrypt(combinedPlaintext, currentShiftValue);

    // Display the encrypted text
    encryptedTextDisplay.innerHTML = `<p class="cipher-result">${encryptedText}</p>`;

    // Also update the decrypted text display to show it can be decrypted back
    const decryptedText = caesarCipherDecrypt(encryptedText, currentShiftValue);
    decryptedTextDisplay.innerHTML = `<p class="plain-result">${decryptedText}</p>`;
}

// Step 5: Decrypt the encrypted text
function decryptText() {
    if (!combinedPlaintext) {
        alert('Please combine your information first');
        return;
    }

    // First, we need an encrypted text to decrypt
    const encryptedText = caesarCipherEncrypt(combinedPlaintext, currentShiftValue);
    const decryptedText = caesarCipherDecrypt(encryptedText, currentShiftValue);

    // Display both encrypted and decrypted results
    encryptedTextDisplay.innerHTML = `<p class="cipher-result">${encryptedText}</p>`;
    decryptedTextDisplay.innerHTML = `<p class="plain-result">${decryptedText}</p>`;
}

// Step 6: Add event listeners
function initializeEventListeners() {
    // Combine button click
    combineBtn.addEventListener('click', combineInformation);

    // Encrypt button click
    encryptBtn.addEventListener('click', encryptText);

    // Decrypt button click
    decryptBtn.addEventListener('click', decryptText);

    // Initially disable encrypt/decrypt buttons until info is combined
    encryptBtn.disabled = true;
    decryptBtn.disabled = true;

    // Add example data for testing
    fullNameInput.value = "ALICE";
    yearLevelSelect.value = "1";
    courseSelect.value = "BSIT";
    shiftNInput.value = "3";
}

// Step 7: Initialize the application
function initializeApp() {
    initializeEventListeners();
    console.log("Caesar Cipher Lab Exam Application initialized");
}

// Step 8: Run the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Additional helper function for testing
function testCaesarCipher() {
    console.log("Testing Caesar Cipher with N=3:");

    const testText = "ALICE | 1 | BSIT";
    const shift = 3;

    const encrypted = caesarCipherEncrypt(testText, shift);
    console.log(`Original: ${testText}`);
    console.log(`Encrypted: ${encrypted}`);
    console.log(`Expected: DOLFH | 1 | EVLW`);

    const decrypted = caesarCipherDecrypt(encrypted, shift);
    console.log(`Decrypted: ${decrypted}`);
    console.log(`Test passed: ${decrypted === testText}`);
}