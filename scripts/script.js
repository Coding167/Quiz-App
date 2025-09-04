let data = [];

// Get a random selection of questions
let questionNum = data.length;

/* start quiz */
let quizContainer = document.querySelector(".quiz-container");
let quiz = document.querySelector(".quiz");
let startbtn = document.querySelector(".start-btn");
let upload = document.querySelector(".start input");

// startbtn.onclick = function () {
//     let file = new FileReader();
//     file.readAsDataURL(upload.files[0]);
// }
upload.addEventListener('change', async function(event) {
    const file = event.target.files[0];  // get the single file (file.txt)
    
    // Read file
    function readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result.trim());
            reader.onerror = () => reject(reader.error);
            reader.readAsText(file);
        });
    }
    
    // Get Text of the file
    const fileContent = await readFileAsText(file);
    data = eval(fileContent);
    // console.log(data);
    questionNum = data.length;

    quizContainer.classList.add("active");
    quiz.classList.add("active");
    // getRandomQuestions(data);
    qNum.textContent = `question 1 / ${questionNum}`;
    length.style.width = `${100 / questionNum}%`;
    score.textContent = `Score 0 / ${questionNum}`;
    getQuestion(data);
    // try {

    // } catch (err) {
    //     console.error('Error reading files:'+ err);
    // }
});

/* quiz */
let length = document.querySelector(".length div");
let score = document.querySelector(".score .score-text");
let question = document.querySelector(".question");
let answers = document.querySelector(".quiz .answers");
let qNum = document.querySelector(".next .q-num");
let nextBtn = document.querySelector(".next .next-btn");
let result = document.querySelector(".result");
let resultCircle = document.querySelector(".result .circle");
let goToHome = document.querySelector(".result .buttons .goto-home");
let again = document.querySelector(".result .buttons .again");
let resultScore = document.querySelector(".result h3");
let scoreNumber = 0;
let counter = 0;

nextBtn.onclick = function () {
    if (counter + 1 >= questionNum) {
        result.classList.add("active");
        quiz.classList.remove("active");
        showResult();
    }else {
        counter++;
        getQuestion(data);
        nextBtn.classList.remove("active");
    }
}

goToHome.onclick = function () {
    quizContainer.classList.remove("active");
    result.classList.remove("active");
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

again.onclick = function () {
    result.classList.remove("active");
    quiz.classList.add("active");
    scoreNumber = 0;
    counter = 0;
    score.textContent = `Score 0 / ${questionNum}`;
    getQuestion(data);
    getRandomQuestions(data);
}

function getQuestion(data) {
    question.innerHTML = `${counter + 1}. ${data[counter]["que"]}`;
    answers.innerHTML = `<div class="answer" onclick="checkAnswer(this)">A. ${data[counter].answers[0]}</div>
                <div class="answer" onclick="checkAnswer(this)">B. ${data[counter].answers[1]}</div>
                <div class="answer" onclick="checkAnswer(this)">C. ${data[counter].answers[2]}</div>
                <div class="answer" onclick="checkAnswer(this)">D. ${data[counter].answers[3]}</div>`;

    qNum.textContent = `question ${counter + 1} / ${questionNum}`;
    length.style.width = `${((counter + 1) / questionNum) * 100}%`;
}


function checkAnswer(answerElement) {
    let selectedText = answerElement.textContent.slice(3).trim(); // Get selected answer text
    let allAnswers = document.querySelectorAll(".answers .answer");
    let correctAnswer = data[counter].correct.trim();


    if (selectedText === correctAnswer) {
        answerElement.classList.add("correct");
        scoreNumber++;
        score.innerHTML = `Score ${scoreNumber} / ${questionNum}`;
    } else {
        allAnswers.forEach(answer => {
            let answerText = answer.textContent.slice(3).trim();
            if (answerText === correctAnswer) {
                answer.classList.add("correct");
            } else {
                answer.classList.add("wrong");
            }
        });
    }

    // Enable the next button
    nextBtn.classList.add("active");
}


function showResult() {
    let resultCircle1 = document.querySelector(".result .circle div");

    const degree = ((scoreNumber / questionNum) * 100) * 3.6;
    const targetPercentage = (scoreNumber / questionNum) * 100;

    let countCircle = 0;
    let num = 0; // Percentage to display
    if (scoreNumber < (0.5 * questionNum)) {
        resultScore.innerHTML = `Your Score <span class="red-q">${scoreNumber}</span> / ${questionNum}`;

    }else if (scoreNumber >= (0.5 * questionNum) && scoreNumber <= Math.floor(questionNum - (0.25 * questionNum))) {
        resultScore.innerHTML = `Your Score <span class="orange-q">${scoreNumber}</span> / ${questionNum}`;

    }else if (scoreNumber > Math.floor(questionNum - (0.25 * questionNum))) {
        resultScore.innerHTML = `Your Score <span class="green-q">${scoreNumber}</span> / ${questionNum}`;

    }

    // Set up the interval to update the gradient and percentage
    let count = setInterval(function () {
        // Update the gradient background
        resultCircle.style.background = `conic-gradient(#009688 ${countCircle}deg, #ffffff1a ${countCircle}deg 360deg)`;

        // Update the percentage text
        resultCircle1.textContent = `${Math.min(num, targetPercentage).toFixed(0)}%`;

        // Increment the angle and percentage
        countCircle += 1;
        num += (targetPercentage / (degree + 1)); // Increment percentage based on degree

        // Stop the interval when the angle reaches the target degree
        if (countCircle >= degree) {
            clearInterval(count);
            resultCircle1.textContent = `${(100 / questionNum) * scoreNumber}%`; // Ensure final percentage display
        }
    }, 1);
}


showResult();