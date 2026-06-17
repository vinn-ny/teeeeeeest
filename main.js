const generateBtn = document.getElementById('generate-btn');
const numbersContainer = document.querySelector('.lotto-numbers');

generateBtn.addEventListener('click', () => {
    // Clear previous numbers
    numbersContainer.innerHTML = '';

    // Create placeholder elements
    for (let i = 0; i < 6; i++) {
        const placeholder = document.createElement('div');
        placeholder.classList.add('number-placeholder');
        numbersContainer.appendChild(placeholder);
    }

    setTimeout(() => {
        const numbers = new Set();
        while (numbers.size < 6) {
            const random = Math.floor(Math.random() * 45) + 1;
            numbers.add(random);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        // Clear placeholders and show numbers
        numbersContainer.innerHTML = '';
        sortedNumbers.forEach((number, index) => {
            const numberElement = document.createElement('div');
            numberElement.classList.add('number');
            numberElement.textContent = number;
            numberElement.style.animation = `fadeIn 0.5s ease-in-out ${index * 0.1}s both`;
            numbersContainer.appendChild(numberElement);
        });
    }, 100); // Short delay to allow placeholders to render
});

// Add keyframes for the animation
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.5);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(styleSheet);
