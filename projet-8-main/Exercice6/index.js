// Variables pour la calculatrice
var displayValue = '';
var firstNumber = '';
var operation = '';
var waitingForNumber = false;

// Fonction pour ajouter des chiffres et opérateurs à l'écran
function appendToDisplay(value) {
    var screen = document.getElementById('display');

    // Si c'est un chiffre
    if (value == '0' || value == '1' || value == '2' || value == '3' || value == '4' || value == '5' || value == '6' || value == '7' || value == '8' || value == '9') {
        if (waitingForNumber == true) {
            screen.value = '';
            waitingForNumber = false;
        }
        screen.value = screen.value + value;
    }

    // Si c'est un opérateur
    if (value == '+') {
        firstNumber = screen.value;
        operation = '+';
        waitingForNumber = true;
    }

    if (value == '-') {
        firstNumber = screen.value;
        operation = '-';
        waitingForNumber = true;
    }

    if (value == '*') {
        firstNumber = screen.value;
        operation = '*';
        waitingForNumber = true;
    }

    if (value == '/') {
        firstNumber = screen.value;
        operation = '/';
        waitingForNumber = true;
    }
}

// Fonction pour calculer le résultat
function calculateResult() {
    var screen = document.getElementById('display');
    var secondNumber = screen.value;
    var result = 0;

    if (operation == '+') {
        result = parseInt(firstNumber) + parseInt(secondNumber);
    }

    if (operation == '-') {
        result = parseInt(firstNumber) - parseInt(secondNumber);
    }

    if (operation == '*') {
        result = parseInt(firstNumber) * parseInt(secondNumber);
    }

    if (operation == '/') {
        if (secondNumber == '0') {
            screen.value = 'Division by zero is not allowed';
            firstNumber = '';
            operation = '';
            waitingForNumber = true;
            return;
        }
        result = parseInt(firstNumber) / parseInt(secondNumber);
    }

    screen.value = result;
    firstNumber = '';
    operation = '';
    waitingForNumber = true;
}

// Fonction pour tout effacer
function clearDisplay() {
    var screen = document.getElementById('display');
    screen.value = '';
    firstNumber = '';
    operation = '';
    waitingForNumber = false;
}