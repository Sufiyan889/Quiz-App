var questions = [
  {
    question: "Q1: HTML Stands for?",
    opt1: "Hyper Text Markup Language",
    opt2: "Hyper Tech Markup Language",
    opt3: "Hyper Touch Markup Language",
    corrAnswer: "Hyper Text Markup Language",
  },
  {
    question: "CSS Stands for",
    opt1: "Cascoding Style Sheets",
    opt2: "Cascading Style Sheets",
    opt3: "Cascating Style Sheets",
    corrAnswer: "Cascading Style Sheets",
  },
  {
    question: "Which tag is used for most large heading",
    opt1: "<h6>",
    opt2: "<h2>",
    opt3: "<h1>",
    corrAnswer: "<h1>",
  },
  {
    question: "Which tag is used to make element unique",
    opt1: "id",
    opt2: "class",
    opt3: "label",
    corrAnswer: "id",
  },
  {
    question: "Any element assigned with id, can be get in css",
    opt1: "by # tag",
    opt2: "by @ tag",
    opt3: "by & tag",
    corrAnswer: "by # tag",
  },
  {
    question: "CSS can be used with ______ methods",
    opt1: "8",
    opt2: "3",
    opt3: "4",
    corrAnswer: "3",
  },
  {
    question: "In JS variable types are ____________",
    opt1: "6",
    opt2: "3",
    opt3: "8",
    corrAnswer: "8",
  },
  {
    question: "In array we can use key name and value",
    opt1: "True",
    opt2: "False",
    opt3: "None of above",
    corrAnswer: "False",
  },
  {
    question: "toFixed() is used to define length of decimal",
    opt1: "True",
    opt2: "False",
    opt3: "None of above",
    corrAnswer: "True",
  },
  {
    question: "push() method is used to add element in the start of array",
    opt1: "True",
    opt2: "False",
    opt3: "None of above",
    corrAnswer: "False",
  },
];

var quesElement = document.getElementById("ques");
var opt1 = document.getElementById("opt1");
var opt2 = document.getElementById("opt2");
var opt3 = document.getElementById("opt3");
var index = 0;
var Btn = document.getElementById("btn");
var scores = 0;
var minute = 9;
var seconds = 59;

var quizbox = document.getElementById("wholequiz");
var timerheading = document.getElementById("timerheading");

function showQuestion() {
  var q = questions[index];
  quesElement.innerText = q.question;
  opt1.innerText = q.opt1;
  opt2.innerText = q.opt2;
  opt3.innerText = q.opt3;
}

function nextQuestion() {
  var allInputs = document.getElementsByTagName("input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      var userValue = allInputs[i].value;
      var selected = questions[index]["opt" + userValue];
      if (selected === questions[index].corrAnswer) {
        scores++;
      }
      allInputs[i].checked = false;
    }
  }

  index++;

  if (index >= questions.length) {
    Swal.fire({
      title: "Quiz Completed!",
      text: `You scored ${scores} out of ${questions.length}`,
      icon: "success",
      confirmButtonColor: "#06b6d4",
    });
    return;
  }

  showQuestion();
  Btn.disabled = true;
}

function trigger() {
  Btn.disabled = false;
}
function timer() {
  var pele = document.getElementById("timer");
  pele.innerHTML = minute + ":" + seconds;
  seconds--;
  if (seconds < 0) {
    minute--;
    seconds = 59;
    if (minute < 0) {
      minute = 0;
      seconds = 0;
      Btn.disabled = true;
      quizbox.style.display = "none";
      timerheading.innerHTML = "THE TIME IS OVER";
    }
  }
}
setInterval(timer, 1000);
showQuestion();
