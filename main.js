// ── Theme toggle ──
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', next);
});

// ── Lotto generator ──
const generateBtn = document.getElementById('generate-btn');
const numbersContainer = document.querySelector('.lotto-numbers');

generateBtn.addEventListener('click', () => {
    numbersContainer.innerHTML = '';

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

        numbersContainer.innerHTML = '';
        sortedNumbers.forEach((number, index) => {
            const numberElement = document.createElement('div');
            numberElement.classList.add('number');
            numberElement.textContent = number;
            numberElement.style.animation = `fadeIn 0.5s ease-in-out ${index * 0.1}s both`;
            numbersContainer.appendChild(numberElement);
        });
    }, 100);
});

// ── Fade-in animation ──
const styleSheet = document.createElement('style');
styleSheet.innerText = `
    @keyframes fadeIn {
        from { opacity: 0; transform: scale(0.5); }
        to   { opacity: 1; transform: scale(1); }
    }
`;
document.head.appendChild(styleSheet);
