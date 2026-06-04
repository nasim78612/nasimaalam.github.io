// --- Responsive Mobile Navigation Drawer ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Simple transition effect icon swap
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    });
});


// --- Interactive Sample Quiz Application ---
const sampleQuestion = {
    question: "Which of the following is a structural feature commonly found in compiled programming languages but evaluated step-by-step in interpreted scripts?",
    options: [
        "Dynamic Allocation Runtime Only",
        "Source Code to Machine Code Ahead-Of-Time (AOT) Translation",
        "Direct Memory Register Addressing without Virtual Stack Maps",
        "Implicit Type Inference Engines"
    ],
    correctIndex: 1,
    explanation: "Ahead-of-Time compilation completely translates source code into native machine execution files prior to launch, whereas interpreters read logic block by block."
};

let selectedOptionIndex = null;

const questionTextElem = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const submitBtn = document.getElementById('submit-btn');
const feedbackElem = document.getElementById('quiz-feedback');

function loadQuizQuestion(quizData) {
    questionTextElem.textContent = quizData.question;
    optionsContainer.innerHTML = '';
    feedbackElem.textContent = '';
    submitBtn.disabled = true;
    selectedOptionIndex = null;

    quizData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.addEventListener('click', () => selectOption(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectOption(index, clickedBtn) {
    // Clear previous selection styling
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));

    // Highlight chosen option
    clickedBtn.classList.add('selected');
    selectedOptionIndex = index;
    submitBtn.disabled = false;
}

submitBtn.addEventListener('click', () => {
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    
    // Disable all options post-submission
    buttons.forEach(btn => btn.disabled = true);
    submitBtn.disabled = true;

    if (selectedOptionIndex === sampleQuestion.correctIndex) {
        buttons[selectedOptionIndex].classList.add('correct');
        feedbackElem.style.color = "var(--success-color)";
        feedbackElem.innerHTML = `<i class="fa-solid fa-circle-check"></i> Correct! ${sampleQuestion.explanation}`;
    } else {
        buttons[selectedOptionIndex].classList.add('wrong');
        buttons[sampleQuestion.correctIndex].classList.add('correct');
        feedbackElem.style.color = "var(--danger-color)";
        feedbackElem.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> Incorrect. Right Answer displayed in green.`;
    }
});

// Initialize the sample module on page render
document.addEventListener('DOMContentLoaded', () => {
    loadQuizQuestion(sampleQuestion);
});