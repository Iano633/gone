const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');
const mainText = document.getElementById('main-text');

let noCount = 0;

// List of messages to show when 'No' is clicked
const phrases = [
    "No",
    "Are you sure?",
    "Really sure??",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely sure?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;("
];

noBtn.addEventListener('click', () => {
    noCount++;
    
    // 1. Change the text of the No button
    const phraseIndex = Math.min(noCount, phrases.length - 1);
    noBtn.textContent = phrases[phraseIndex];

    // 2. Make the Yes button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.4}px`;
    yesBtn.style.padding = `${parseFloat(window.getComputedStyle(yesBtn).padding) * 1.2}px`;

    // 3. If she keeps saying no, move the No button randomly (optional)
    // You can add logic here to move the button if you want it to be even harder to click!
});

yesBtn.addEventListener('click', () => {
    // Hide question, show success
    questionSection.classList.add('hidden');
    successSection.classList.remove('hidden');
});