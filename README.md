# Random Number Generator

A simple web-based random number generator built with HTML, CSS, and JavaScript. It lets users enter a minimum and maximum value and generates a random integer within that range.

## Features

- Enter a minimum and maximum value
- Generate a random number between the two values
- Reset the form and results
- Show an error message when the input values are invalid

## How to Use

1. Open the project folder in your browser by launching [index.html](index.html).
2. Enter a minimum value in the "Min" field.
3. Enter a maximum value in the "Max" field.
4. Click "Generate Random Number" to see the result.
5. Click "Reset" to clear the inputs and result.

## Project Structure

- [index.html](index.html) - Contains the app layout and input fields
- [style.css](style.css) - Styles the user interface
- [script.js](script.js) - Handles input validation and random number generation

## Notes

The app validates that the maximum value is greater than the minimum value before generating a number. If the values are invalid, it displays a message asking the user to enter a valid range.
