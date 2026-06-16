function detectMeanAnomaly(transactions, newAmount) {

    if (transactions.length === 0) {
        return false;
    }

    const total = transactions.reduce(
        (sum, transaction) => {
            return sum + Number(transaction.amount);
        },
        0
    );

    const mean = total / transactions.length;

    console.log("Mean:", mean);

    return newAmount > mean * 2;
}

function detectMedianAnomaly(transactions, newAmount) {

    if (transactions.length === 0) {
        return false;
    }

    const amounts = transactions
        .map(t => Number(t.amount))
        .sort((a, b) => a - b);

    const middle = Math.floor(amounts.length / 2);

    let median;

    if (amounts.length % 2 === 0) {

        median =
            (amounts[middle - 1] + amounts[middle]) / 2;

    } else {

        median = amounts[middle];
    }

    console.log("Median:", median);

    return newAmount > median * 2;
}

function detectModeAnomaly(transactions, newAmount) {

    if (transactions.length === 0) {
        return false;
    }

    const frequency = {};

    transactions.forEach(transaction => {

        const amount = Number(transaction.amount);

        frequency[amount] =
            (frequency[amount] || 0) + 1;
    });

    let mode = null;
    let maxCount = 0;

    for (let amount in frequency) {

        if (frequency[amount] > maxCount) {

            maxCount = frequency[amount];
            mode = Number(amount);
        }
    }

    console.log("Mode:", mode);

    return newAmount > mode * 2;
}

function detectVarianceAnomaly(transactions, newAmount) {

    if (transactions.length === 0) {
        return false;
    }

    const amounts = transactions.map(
        t => Number(t.amount)
    );

    const mean =
        amounts.reduce((a, b) => a + b, 0)
        / amounts.length;

    const variance =
        amounts.reduce((sum, value) => {

            return sum + Math.pow(value - mean, 2);

        }, 0) / amounts.length;

    console.log("Variance:", variance);

    return newAmount > mean + variance;
}

function detectZScoreAnomaly(transactions, newAmount) {

    if (transactions.length === 0) {
        return false;
    }

    const amounts = transactions.map(
        t => Number(t.amount)
    );

    const mean =
        amounts.reduce((a, b) => a + b, 0)
        / amounts.length;

    const variance =
        amounts.reduce((sum, value) => {

            return sum + Math.pow(value - mean, 2);

        }, 0) / amounts.length;

    const stdDev = Math.sqrt(variance);

    const zScore =
        (newAmount - mean) / stdDev;

    console.log("Z-Score:", zScore);

    return zScore > 2;
}

const strategies = {
    mean: detectMeanAnomaly,
    median: detectMedianAnomaly,
    mode: detectModeAnomaly,
    variance: detectVarianceAnomaly,
    zscore: detectZScoreAnomaly
};

module.exports = {
    detectMeanAnomaly,
    detectMedianAnomaly,
    detectModeAnomaly,
    detectVarianceAnomaly,
    detectZScoreAnomaly,
    strategies
};