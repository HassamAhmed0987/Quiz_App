
const quizStartBtn = document.querySelector(".start-html-quiz")

quizStartBtn.addEventListener("click", function () {
  let htmlModel = document.querySelector(".html-model")

  htmlModel.style.display = "flex"
})


// -------------------------------------------------------------------------------


const questions = [
    {
        question: "what is the full form of HTML?",
        answer: [
            { text: "Hyper Traning Marking Language", correct: false},
            { text: "Hyper Text Markup Language", correct: true},
            { text: "Hyper Text Marketing Language", correct: false},
            { text: "Hyper Text Marketing Language", correct: false}
        ]
    },
    {
        question: "Which tag is used to start html sturcture?",
        answer: [
            { text: "<start>", correct: false},
            { text: "<html>", correct: true},
            { text: "<body>", correct: false},
            { text: "<head>", correct: false}
        ]
    },
    {
        question: "WHich tag is used to write main heading?",
        answer: [
            { text: "<p>", correct: false},
            { text: "<heading>", correct: false},
            { text: "<h1>", correct: true},
            { text: "<text>", correct: false}
        ]
    },
    {
        question: "Which tag is used to add image in html?",
        answer: [
            { text: "<pic>", correct: false},
            { text: "<img>", correct: true},
            { text: "<image>", correct: false},
            { text: "<photo>", correct: false}
        ]
    },
    {
        question: "Which tag is used to link to other pages form your html?",
        answer: [
            { text: "<a>", correct: true},
            { text: "<link>", correct: false},
            { text: "<href>", correct: false},
            { text: "<url>", correct: false}
        ]
    }
]


const questionElement = document.querySelector(".html-question")
const answerButtons = document.querySelector(".answer-btns")
const nextBtn = document.querySelector(".nextbtn")


let questionIndex = 0;
let score = 0;

function startQuiz() {
    questionIndex = 0
    score = 0
    nextBtn.textContent = "Next"
    showQuestion()
}

function showQuestion() {
    resetState()
    let currentQUestion = questions[questionIndex]
    let questionNo = questionIndex + 1
    questionElement.textContent = `${questionNo}: ${currentQUestion.question}` 


    currentQUestion.answer.forEach(function (answer) {
        let button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("btn")
        answerButtons.appendChild(button)
        if(answer.correct){
            button.dataset.correct = answer.correct
        }

        button.addEventListener("click", selectAnswer)

    })


}

function resetState() {
    nextBtn.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target
    const isCorrect = selectedBtn.dataset.correct === "true"
    if(isCorrect){
        selectedBtn.classList.add("correct")
        score++
    }else{
        selectedBtn.classList.add("incorrect")
    }
    Array.from(answerButtons.children).forEach(function (button) {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        button.disabled = true
    })
    nextBtn.style.display = "block"
}





function showScore() {
    resetState()
    questionElement.textContent = `You scored ${score} out of ${questions.length}`
    nextBtn.textContent = "play again"
    nextBtn.style.display = "block"
}



function handleNextButton() {
    questionIndex++
    if(questionIndex < questions.length){
        showQuestion()
    } else {
        showScore()
    }
}




nextBtn.addEventListener("click", function () {
    if(questionIndex < questions.length){
        handleNextButton()
    } else {
        startQuiz()
    }
})

startQuiz()

