# Polynomial Constant Solver

This project provides a Node.js script to solve for the constant `c` in a quadratic polynomial of the form `y = ax^2 + bx + c`. Given a set of data points, the script uses the first `k` points to determine the coefficients `a`, `b`, and `c` by solving a system of linear equations.

## Technologies Used

*   **Node.js**: The JavaScript runtime environment.
*   **big-integer**: A JavaScript library for arbitrary-precision integer arithmetic, used to handle large numbers in calculations and base conversions.

## Input Format

The script reads its input from an `input.json` file. This file should contain an array of test cases. Each test case is a JSON object with the following structure:

```json
[
  {
    "keys": {
      "n": 4, // Total number of data points available
      "k": 3  // Number of points to use for calculation (k >= 3 for a quadratic polynomial)
    },
    "1": {
      "base": "10",
      "value": "4"
    },
    "2": {
      "base": "2",
      "value": "111"
    },
    "3": {
      "base": "10",
      "value": "12"
    },
    "6": {
      "base": "4",
      "value": "213"
    }
  },
  {
    "keys": {
      "n": 10,
      "k": 7
    },
    "1": {
      "base": "6",
      "value": "13444211440455345511"
    },
    "2": {
      "base": "15",
      "value": "aed7015a346d635"
    },
    "3": {
      "base": "15",
      "value": "6aeeb69631c227c"
    },
    "4": {
      "base": "16",
      "value": "e1b5e05623d881f"
    },
    "5": {
      "base": "8",
      "value": "316034514573652620673"
    },
    "6": {
      "base": "3",
      "value": "2122212201122002221120200210011020220200"
    },
    "7": {
      "base": "3",
      "value": "20120221122211000100210021102001201112121"
    },
    "8": {
      "base": "6",
      "value": "20220554335330240002224253"
    },
    "9": {
      "base": "12",
      "value": "45153788322a1255483"
    },
    "10": {
      "base": "7",
      "value": "1101613130313526312514143"
    }
  }
]
```

*   `keys.n`: The total number of data points provided in the test case.
*   `keys.k`: The number of initial data points (`x=1` to `x=k`) that the script will use to solve for `a`, `b`, and `c`. For a quadratic equation, `k` must be at least 3.
*   `"X"`: Each subsequent key represents an `x` value (e.g., "1", "2", "3").
    *   `base`: The base of the `value` (e.g., "10" for decimal, "16" for hexadecimal).
    *   `value`: The `y` value corresponding to `x`, represented as a string in the specified `base`.

## Output

The script will process each test case sequentially and output the calculated coefficients `a`, `b`, and `c` for each. Finally, it will provide a summary of the constant `c` for all processed test cases.

Example Output:

```
--- Processing Test Case 1 ---
Calculated a: 1
Calculated b: 0
Calculated c: 3

--- Processing Test Case 2 ---
Calculated a: -222143927306390871
Calculated b: 986359991723067022
Calculated c: -763220979322074660

--- Summary of Constant c for all Test Cases ---
Test Case 1: Constant c is 3
Test Case 2: Constant c is -763220979322074660
```

## How to Run

1.  **Ensure Node.js is installed**: If not, download and install it from [nodejs.org](https://nodejs.org/).
2.  **Install dependencies**: Open your terminal in the project directory and run:
    ```bash
    npm install big-integer
    ```
3.  **Prepare `input.json`**: Make sure your `input.json` file is correctly formatted as described above, containing the test cases you wish to process.
4.  **Execute the script**: Run the following command in your terminal:
    ```bash
    node solve_polynomial.js
    ```

## Manual Verification

To manually verify the calculated constant `c` for a given test case, you can use the outputted `a`, `b`, and `c` values and substitute them back into the quadratic polynomial equation `y = ax^2 + bx + c`. For example, using the first test case's output (`a=1`, `b=0`, `c=3`) and its first point (`x=1, y=4`):

`4 = 1*(1)^2 + 0*(1) + 3`
`4 = 1 + 0 + 3`
`4 = 4`

If the equation holds true for the first `k` points, then the calculated `c` is correct. For test cases with very large numbers, manual verification becomes impractical, but the `big-integer` library ensures the script's accuracy.