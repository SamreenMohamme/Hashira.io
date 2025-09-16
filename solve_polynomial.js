const fs = require('fs');
const bigInt = require('big-integer');

// Function to convert a number from a given base to decimal
function baseToDecimal(value, base) {
    return bigInt(value, base);
}

// Function to read the input JSON file
function readInput(filePath) {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading or parsing input file:", error);
        return null;
    }
}

// Main function to solve the polynomial
function solvePolynomial() {
    const filePath = 'input.json';
    const allInputData = readInput(filePath);
    const allCalculatedC = []; // Declare array here

    if (!allInputData || !Array.isArray(allInputData)) {
        console.error("Error: Input data is not a valid array of test cases.");
        return;
    }

    allInputData.forEach((inputData, index) => {
        console.log(`\n--- Processing Test Case ${index + 1} ---`);

        const k = inputData.keys.k;
        const n = inputData.keys.n;

        if (k < 3) {
            console.error("Insufficient number of roots (k) to solve for a, b, and c in a quadratic equation.");
            return;
        }

        const points = [];
        for (let i = 1; i <= n; i++) {
            if (inputData[i.toString()]) {
                const x = bigInt(i);
                const base = parseInt(inputData[i.toString()].base);
                const value = inputData[i.toString()].value;
                const y = baseToDecimal(value, base);
                points.push({ x, y });
            }
        }

        if (points.length < k) {
            console.error("Not enough valid points found in the input to satisfy k.");
            return;
        }

        const selectedPoints = points.slice(0, k);

        const p1 = selectedPoints[0];
        const p2 = selectedPoints[1];
        const p3 = selectedPoints[2];

        const x1 = p1.x;
        const y1 = p1.y;
        const x2 = p2.x;
        const y2 = p2.y;
        const x3 = p3.x;
        const y3 = p3.y;

        const x1_sq = x1.pow(2);
        const x2_sq = x2.pow(2);
        const x3_sq = x3.pow(2);

        const A1 = x2_sq.minus(x1_sq);
        const B1 = x2.minus(x1);
        const C1 = y2.minus(y1);

        const A2 = x3_sq.minus(x1_sq);
        const B2 = x3.minus(x1);
        const C2 = y3.minus(y1);

        const denominator = A2.times(B1).minus(B2.times(A1));

        if (denominator.isZero()) {
            console.error("Cannot solve for a and b. The points might be collinear or not distinct enough.");
            return;
        }

        const numerator_a = C2.times(B1).minus(B2.times(C1));
        const a = numerator_a.divide(denominator);

        const b = (C1.minus(A1.times(a))).divide(B1);

        const c = y1.minus(a.times(x1_sq)).minus(b.times(x1));

        console.log("Calculated a:", a.toString());
        console.log("Calculated b:", b.toString());
        console.log("Calculated c:", c.toString());
        
        // Store the calculated c for later summary
        allCalculatedC.push({ testCase: index + 1, c: c.toString() });
    });

    console.log("\n--- Summary of Constant c for all Test Cases ---");
    allCalculatedC.forEach(item => {
        console.log(`Test Case ${item.testCase}: Constant c is ${item.c}`);
    });
}

solvePolynomial();