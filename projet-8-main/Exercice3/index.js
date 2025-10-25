function calculateAverage(data) {
    if (!Array.isArray(data) || data.length === 0) {
        return 'No numbers to calculate average';
    }

    let sum = 0
    data.forEach(number => {
        sum += Number(number);
    })
    return sum / data.length;
}

// Exemples d'utilisation de la fonction
console.log(calculateAverage([5, 10, 15])) // retourne 10
console.log(calculateAverage([10, 20, 30, 20])) // retourne 20
console.log(calculateAverage()) // No numbers to calculate average

export default calculateAverage
