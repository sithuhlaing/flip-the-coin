// Get references to the HTML elements
const flipButton = document.getElementById('flip-button');
const coinDisplay = document.getElementById('coin-display');
const resultDisplay = document.getElementById('result-display');

// Add an event listener to the button
flipButton.addEventListener('click', () => {
    // Generate a random number (0 or 1)
    const random = Math.random();
    
    // Determine the result based on the random number
    const result = random < 0.5 ? "Heads" : "Tails";

    // Display the result on the coin and in the result text
    coinDisplay.textContent = result;
    resultDisplay.textContent = `The coin landed on: ${result}!`;

    // Optional: Add a subtle animation class to the coin for effect
    coinDisplay.classList.add('flipping');
    setTimeout(() => {
        coinDisplay.classList.remove('flipping');
    }, 500); // Remove the class after 0.5 seconds
});