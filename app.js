const questions = [
    {
        question: "Azərbaycanın ilk paytaxtı hansı şəhər olmuşdur?",
        options: ["Gəncə", "Baku", "Naxçıvan", "Şəki"],
        correct: 0
    },
    {
        question: "İnternet brauzerlərində internet səhifəsini yeniləmək üçün klaviaturada hansı qısa düymədən istifadə olunur?",
        options: ["F2", "F5", "F11", "Esc"],
        correct: 1
    },
    {
        question: "Hansı proqramlaşdırma dili veb-saytların interaktivliyini və dinamikliyini təmin edir?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "Dünyanın ən böyük gölü hansıdır?",
        options: ["Xəzər dənizi", "Baykal gölü", "Viktoriya gölü", "Arat gölü"],
        correct: 0
    },
    {
        question: "Git sistemində dəyişiklikləri yerli yaddaşa (local repository) qeyd etmək üçün hansı əmr yazılır?",
        options: ["git push", "git clone", "git commit", "git add"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const scoreText = document.getElementById('score-text');
const feedbackText = document.getElementById('feedback-text');

const init = () => {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
};

const startQuiz = () => {
    startScreen.classList.add('hide');
    quizScreen.classList.remove('hide');
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
};

const showQuestion = () => {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;

    progressText.textContent = `Sual: ${currentQuestionIndex + 1} / ${questions.length}`;
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.className = 'option-btn';
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });
};

const resetState = () => {
    nextBtn.classList.add('hide');
    optionsContainer.innerHTML = '';
};

const selectAnswer = (e) => {
    const selectedBtn = e.target;
    const selectedAnswer = parseInt(selectedBtn.dataset.index);
    const correctAnswer = questions[currentQuestionIndex].correct;

    const allButtons = optionsContainer.querySelectorAll('.option-btn');
    
    allButtons.forEach(btn => {
        btn.disabled = true;
        const btnIndex = parseInt(btn.dataset.index);
        if (btnIndex === correctAnswer) {
            btn.classList.add('correct');
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;
    } else {
        selectedBtn.classList.add('wrong');
    }

    nextBtn.classList.remove('hide');
};

const handleNextQuestion = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
};

const showResults = () => {
    quizScreen.classList.add('hide');
    resultScreen.classList.remove('hide');
    
    scoreText.textContent = `${score} / ${questions.length}`;
    
    if (score === questions.length) {
        feedbackText.textContent = "Mükəmməl! Bütün suallara düzgün cavab verdiniz. 🎉";
    } else if (score >= 3) {
        feedbackText.textContent = "Yaxşı nəticədir! Özünüzü daha da inkişaf etdirə bilərsiniz. 👍";
    } else {
        feedbackText.textContent = "Daha çox çalışmaq lazımdır. Yenidən cəhd edin! 📚";
    }
};

const restartQuiz = () => {
    resultScreen.classList.add('hide');
    startQuiz();
};

document.addEventListener('DOMContentLoaded', init);