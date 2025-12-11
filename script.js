let display = document.getElementById('display');
let current = '';

function press(key) {
    current += key;
    display.value = current;
}

function clearDisplay() {
    current = '';
    display.value = '';
}

function calculate() {
    try {
        current = eval(current).toString();
        display.value = current;
    } catch {
        display.value = 'Error';
        current = '';
    }
}
