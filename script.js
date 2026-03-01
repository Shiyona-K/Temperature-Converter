document.getElementById('convertBtn').addEventListener('click', () => {
    const degrees = parseFloat(document.getElementById('degrees').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const resultDisplay = document.getElementById('resultDisplay');

    // 1. Validation: Check if input is a number
    if (isNaN(degrees)) {
        alert("Please enter a valid number!");
        return;
    }

    let result;

    // 2. Conversion Logic
    if (fromUnit === toUnit) {
        result = degrees;
    } else if (fromUnit === "C") {
        if (toUnit === "F") result = (degrees * 9/5) + 32;
        if (toUnit === "K") result = degrees + 273.15;
    } else if (fromUnit === "F") {
        if (toUnit === "C") result = (degrees - 32) * 5/9;
        if (toUnit === "K") result = (degrees - 32) * 5/9 + 273.15;
    } else if (fromUnit === "K") {
        if (toUnit === "C") result = degrees - 273.15;
        if (toUnit === "F") result = (degrees - 273.15) * 9/5 + 32;
    }

    // 3. Display area with correct unit
    resultDisplay.innerText = `${result.toFixed(2)} °${toUnit === 'K' ? 'K' : toUnit}`;
});