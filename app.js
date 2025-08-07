let SecretNumber = generateSecretNumber(); // Generate a random number between 1 and 100
let attempts = 0;


function asignTextElement(element, text) {
    let elementHTML = document.querySelector(element);
    elementHTML.innerHTML = text;
    return;
}


function validatingap() {
    let UserNumber = parseInt(document.getElementById('userValue').value);

    if (UserNumber === SecretNumber) {
        asignTextElement('p', `You guessed it on ${attempts} ${(attempts === 1) ? 'try' : 'tries'}... The number is: ${SecretNumber}!`);
        document.getElementById('reboot').removeAttribute('disabled');
    }else{
        if (UserNumber < SecretNumber) {
            asignTextElement('p', `The number is greater than ${UserNumber}. Try again!`);
        } else {
            asignTextElement();
        }
        attempts++;
        CleanBox();
    }
    return;
}

function CleanBox() {
    document.querySelector('#userValue').value = '';
}

function generateSecretNumber() {
    return Math.floor(Math.random()*100)+1; // Generate a random number between 1 and 100
}

function initialConditions() {
    asignTextElement('h1', "Guess the Secret Number!");
            // This code initializes the game by setting up the variables and starting the guessing loop
asignTextElement('p', "You have to guess the secret number between 1 and 100.");
SecretNumber = generateSecretNumber(); // Generate a new random number
attempts = 1; // Reset the number of attempts
}

function rebootGame() {
    CleanBox();
    initialConditions();
    SecretNumber = generateSecretNumber(); // Generate a new random number
    document.querySelector('#reboot').setAttribute('disabled', 'true');

}

initialConditions(); // Display the initial message when the game starts