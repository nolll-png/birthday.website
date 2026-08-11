// ================================
// BIRTHDAY COUNTDOWN
// ================================

// Tukar tarikh birthday BF dekat sini
const birthday = new Date("August 12, 2026 00:00:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference = birthday - now;


    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }


    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");
}


// Update every second

setInterval(updateCountdown, 1000);

updateCountdown();


// ================================
// SURPRISE BUTTON
// ================================

function openSurprise() {

    window.location.href = "quiz.html";

}
// =================================
// PASSWORD
// =================================

const correctPassword = "10112025";

let currentQuestion = 0;


// =================================
// QUESTIONS
// =================================

const questions = [

    {
        question: " first date kita dekat mana!!!!",

        answers: [
            "A. pantai mangkuk",
            "B. warung cikna",
            "C. flat",
            "D. pantai jambu bongkok"
        ],

        correct: 3
    },


    {
        question: "ayat yang you cakap dekat i masa dalam dewan lestari tuu and until now i ingat",

        answers: [
            "A. padan muka",
            "B. nak tengok",
            "C. iniii taaaaakbolleehhh",
            "D. werkkk"
        ],

        correct: 2
    },


    {
        question: "i cantik tak",

        answers: [
            "A. CANTIKKKKK SANGAAAATTTT DAHLA COMELLL IMUTT LAWOOO DOOH DOOH LAH !!!",
            "B. biasa je",
            "C. tak langsung dahla suka merajuk",
            "D. tak"
        ],

        correct: 0
    },


    {
        question: "i suka apa?",

        answers: [
            "A. you",
            "B. azhan",
            "C. muhammad azhan",
            "D. muhammad azhan bin amran"
        ],

        correct: 3
    },


    {
        question: "Who loves you more? 🫶🏻",

        answers: [
            "A. i",
            "B. ainul cantek",
            "C. acap ",
            "D. jepa"
        ],

        correct: 1
    }

];


// =================================
// CHECK PASSWORD
// =================================

function checkPassword() {

    const password =
        document.getElementById("password")
        .value
        .trim()
        .toLowerCase();


    if (password === correctPassword) {

        // Hide password section

        document.querySelector(".password-section").style.display =
            "none";


        // Change button

        document.getElementById("unlock-btn").style.display =
            "none";


        // Show quiz

        document.getElementById("quiz-section").style.display =
            "block";


        showQuestion();

    } else {

        document.getElementById("error-message").innerText =
            "Hmmmm... wrong password 👀 Try again, bebe ! 💙";

    }

}


// =================================
// SHOW QUESTION
// =================================

function showQuestion() {

    const questionData = questions[currentQuestion];


    document.getElementById("question-number").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    document.getElementById("question").innerText =
        questionData.question;


    const answersContainer =
        document.getElementById("answers");


    answersContainer.innerHTML = "";


    document.getElementById("feedback").innerText = "";


    questionData.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.classList.add("answer-btn");

        button.innerText = answer;


        button.onclick = function () {

            checkAnswer(index, button);

        };


        answersContainer.appendChild(button);

    });

}


// =================================
// CHECK ANSWER
// =================================

function checkAnswer(selectedAnswer, button) {

    const correctAnswer =
        questions[currentQuestion].correct;


    const allButtons =
        document.querySelectorAll(".answer-btn");


    // Correct answer 💙

    if (selectedAnswer === correctAnswer) {

        button.classList.add("correct");

        document.getElementById("feedback").innerText =
            "Correct bebe ! i sayangggg youuu🥹💙";


        // Disable all buttons

        allButtons.forEach(btn => {

            btn.disabled = true;

        });


        setTimeout(() => {

            currentQuestion++;


            // All questions completed 🎉

            if (currentQuestion >= questions.length) {

                completeQuiz();

            } else {

                showQuestion();

            }

        }, 1000);


    }

    // Wrong answer ❌

    else {

        button.classList.add("wrong");

        document.getElementById("feedback").innerText =
            "Wrong answer werkk 😭 Try again!";


        setTimeout(() => {

            button.classList.remove("wrong");

        }, 500);

    }

}


// =================================
// COMPLETE QUIZ
// =================================

function completeQuiz() {

    document.getElementById("quiz-section").innerHTML = `

        <div class="success">

            <div style="font-size:60px;">
                🎉
            </div>

            <h2>
                ACCESS GRANTED 🔓
            </h2>

            <p>
                You got everything right!
                <br>
                hihi lope u 🥹💙
            </p>

            <button onclick="goToPage2()">
                Open Your Surprise 💌
            </button>

        </div>

    `;

}


// =================================
// GO TO PAGE 2
// =================================

function goToPage2() {

    window.location.href = "page2.html";

}