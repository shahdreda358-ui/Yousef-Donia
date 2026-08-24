const questions = [

    // السؤال الأول
    {
        question: "بتحبيني يا ملك ❤️",

        answers: [

            {
                text: " 8/9/2025❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "اشطر ملك ❤️",
                    message: "ربنا يخليكي ليا يارب 😂❤️"
                }
            },

            {
                text: "7/9/2025",
                correct: false,

                response: {
                    icon: "😂",
                    title: "والله؟؟😂",
                    message: "لاء بجد والله؟؟؟😂❤️"
                }
            }

        ]
    },


    {
        question: "مين أكتر شخص بيدلع التاني؟ 🥹❤️",

        answers: [

            {
                text: "انت ❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "شاطره ❤️",
                    message: "عارف إنك مش هتقدري تنكري الحقيقة 😂❤️"
                }
            },

            {
                text: "انا❤️",
                correct: false,

                response: {
                    icon: "😂",
                    title: "انتي ازاي يعني 😂❤️",
                    message: "أنا اللي بدلعك أصلًا 😂❤️"
                }
            }

        ]
    },


    // السؤال الثالث
    {
        question: "لو زعلت منك، تعملي إيه؟ 😤❤️",

        answers: [

            {
                text: "أصالحك طبعًا ❤️",
                correct: true,

                response: {
                    icon: "🥰",
                    title: "شطوووووره ❤️",
                    message: "كده الكلام الصح يا حبيبتي 😂❤️"
                }
            },

            {
                text: "أصالحك بردو، مفيش أوبشن 😂",
                correct: true,

                response: {
                    icon: "😍",
                    title: "شطوره ❤️",
                    message:  "😂❤️"
                }
            }

        ]
    },

    {
        question: "إيه أهم حاجة بينا؟ ❤️",

        answers: [
            {
                text: "الحب والاهتمام ❤️",
                correct: true
            },

            {
                text: "الخناق 😂",
                correct: false
            }
        ]
    },

    {
        question: "هتفضلي معايا يا ملاكي؟ 🥹❤️",

        answers: [
            {
                text: "طبعًا للأبد ❤️",
                correct: true
            },

            {
                text: "مش عارفه 😂",
                correct: false
            }
        ]
    }

];


let currentQuestion = 0;

let answers = [];

let score = 0;


// ==============================
// Elements
// ==============================

const questionElement =
    document.getElementById("question");

const questionNumber =
    document.getElementById("questionNumber");

const answersContainer =
    document.querySelector(".answers");

const questionCard =
    document.querySelector(".question-card");

const resultCard =
    document.getElementById("resultCard");

const resultIcon =
    document.getElementById("resultIcon");

const resultTitle =
    document.getElementById("resultTitle");

const resultMessage =
    document.getElementById("resultMessage");

const quizNextBtn =
    document.getElementById("quizNextBtn");

const quizPrevBtn =
    document.getElementById("quizPrevBtn");

const finalCard =
    document.getElementById("finalCard");

const scoreElement =
    document.getElementById("score");


// ==============================
// Show Question
// ==============================

function showQuestion() {

    const current = questions[currentQuestion];

    questionElement.textContent =
        current.question;


    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;


    answersContainer.innerHTML = "";


    current.answers.forEach((answer, index) => {

        const button =
            document.createElement("button");


        button.classList.add("answer");


        button.textContent =
            answer.text;


        // لو السؤال اتجاوب عليه قبل كده
        if (answers[currentQuestion] !== undefined) {

            if (answers[currentQuestion].index === index) {

                button.classList.add("selected");

            }

        }


        button.addEventListener("click", function () {

            selectAnswer(answer, index);

        });


        answersContainer.appendChild(button);

    });


    // زرار Previous

    if (currentQuestion === 0) {

        quizPrevBtn.disabled = true;

    } else {

        quizPrevBtn.disabled = false;

    }


    // زرار Next

    if (currentQuestion === questions.length - 1) {

        quizNextBtn.textContent = "Finish ❤️";

    } else {

        quizNextBtn.textContent = "Next ❤️";

    }

}


// ==============================
// Select Answer
// ==============================

function selectAnswer(answer, answerIndex) {

    answers[currentQuestion] = {

        index: answerIndex,

        correct: answer.correct

    };


    calculateScore();


    // نخفي السؤال

    questionCard.style.display = "none";


    // نظهر الرد

    resultCard.style.display = "block";


    resultIcon.textContent =
        answer.response.icon;


    resultTitle.textContent =
        answer.response.title;


    resultMessage.textContent =
        answer.response.message;

}


// ==============================
// Calculate Score
// ==============================

function calculateScore() {

    score = 0;


    answers.forEach(answer => {

        if (answer && answer.correct) {

            score++;

        }

    });

}


// ==============================
// Next Button
// ==============================

quizNextBtn.addEventListener("click", function () {


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;


        resultCard.style.display = "none";

        questionCard.style.display = "block";


        showQuestion();

    }

    else {

        resultCard.style.display = "none";

        questionCard.style.display = "none";


        showFinalResult();

    }

});


// ==============================
// Previous Button
// ==============================

quizPrevBtn.addEventListener("click", function () {


    if (currentQuestion > 0) {

        currentQuestion--;


        resultCard.style.display = "none";

        finalCard.style.display = "none";

        questionCard.style.display = "block";


        showQuestion();

    }

});


// ==============================
// Final Result
// ==============================

function showFinalResult() {

    calculateScore();


    finalCard.style.display = "block";


    scoreElement.textContent =
        `نتيجتك: ${score} / ${questions.length}`;


    const finalMessage =
        document.querySelector(".final-message");


    if (score === questions.length) {

        finalMessage.textContent =
            "برافوووو عليكي 😂❤️ كده أنتي عارفه تختاري كل الإجابات الصح!";

    }

    else if (score >= questions.length / 2) {

        finalMessage.textContent =
            "شاطره يا حبيبي 😂❤️ بس كان ممكن تبقى أحلى من كده!";

    }

    else {

        finalMessage.textContent =
            "تحفههههه 😂😤❤️ إنتي محتاج تذاكري أكتر!";

    }

}


// ==============================
// Start Quiz
// ==============================

showQuestion();