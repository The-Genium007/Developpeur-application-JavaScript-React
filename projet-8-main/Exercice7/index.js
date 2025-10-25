function convertToBinary() {
    const decimalInput = document.getElementById("decimalInput");
    const binaryResult = document.getElementById("binaryResult");
    const inputValue = decimalInput.value.trim();
    
    if (!/^-?\d+$/.test(inputValue)) {
        binaryResult.innerText = '';
        return;
    }
    
    const decimalInputNumber = parseInt(inputValue, 10);
    if (Number(decimalInputNumber)){
        binaryResult.innerText = decimalInputNumber.toString(2);
    } else {
        binaryResult.innerText = '';
    }
}