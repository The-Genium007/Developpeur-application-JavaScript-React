function pairNumbers(min, max) {
    let result = "";

    for (let i = min; i <= max; i++) {
        if (i % 2 === 0) {
            if (result === "") {
                result = i.toString();
            } else {
                result += "," + i;
            }
        }
    }

    return result;
}

export default pairNumbers