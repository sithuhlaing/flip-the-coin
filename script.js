// Get references to the elements
const flipButton = document.getElementById('flip-button');
const coinImg = document.getElementById('coin-img');
const resultText = document.getElementById('result-text');
const coinContainer = document.getElementById('coin-container');

// A function to handle the flip logic
const flipCoin = () => {
    // Disable the button and make coin non-clickable during animation
    flipButton.disabled = true;
    coinContainer.style.pointerEvents = 'none';

    // Reset animation by removing and re-adding the class
    coinImg.classList.remove('flipping');
    // Force reflow for animation restart (important!)
    void coinImg.offsetWidth; 
    coinImg.classList.add('flipping');

    // Update result text to indicate flipping in progress
    resultText.textContent = "Flipping...";

    // Use setTimeout to change the image and enable interaction AFTER the animation
    setTimeout(() => {
        const random = Math.random();
        const result = random < 0.5 ? "Heads" : "Tails";

        coinImg.src = `images/${result.toLowerCase()}.png`;
        coinImg.alt = result;
        resultText.textContent = result;

        // Re-enable the button and coin interactivity
        flipButton.disabled = false;
        coinContainer.style.pointerEvents = 'auto';

    }, 1500); // This timeout should match the animation duration (1.5s = 1500ms)
};

// Add event listeners
flipButton.addEventListener('click', flipCoin);
coinContainer.addEventListener('click', flipCoin);