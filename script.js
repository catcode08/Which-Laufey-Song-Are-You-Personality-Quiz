/*Add your JavaScript here*/
var fromthestartScore = 0;
var lovergirlScore = 0;
var iwishyouloveScore = 0;
var valentineScore = 0;

var questionCount = 0;

var result = document.getElementById("result");
var restart = document.getElementById("restart");
var displayResult = document.getElementById("displayResult")

var q1a1 = document.getElementById("q1a1");
var q1a2 = document.getElementById("q1a2");
var q1a3 = document.getElementById("q1a3");
var q1a4 = document.getElementById("q1a4");

var q2a1 = document.getElementById("q2a1");
var q2a2 = document.getElementById("q2a2");
var q2a3 = document.getElementById("q2a3");
var q2a4 = document.getElementById("q2a4");

var q3a1 = document.getElementById("q3a1");
var q3a2 = document.getElementById("q3a2");
var q3a3 = document.getElementById("q3a3");
var q3a4 = document.getElementById("q3a4");

var q4a1 = document.getElementById("q4a1");
var q4a2 = document.getElementById("q4a2");
var q4a3 = document.getElementById("q4a3");
var q4a4 = document.getElementById("q4a4");

var q5a1 = document.getElementById("q5a1");
var q5a2 = document.getElementById("q5a2");
var q5a3 = document.getElementById("q5a3");
var q5a4 = document.getElementById("q5a4");

var q6a1 = document.getElementById("q6a1");
var q6a2 = document.getElementById("q6a2");
var q6a3 = document.getElementById("q6a3");
var q6a4 = document.getElementById("q6a4");

var q7a1 = document.getElementById("q7a1");
var q7a2 = document.getElementById("q7a2");
var q7a3 = document.getElementById("q7a3");
var q7a4 = document.getElementById("q7a4");

var q8a1 = document.getElementById("q8a1");
var q8a2 = document.getElementById("q8a2");
var q8a3 = document.getElementById("q8a3");
var q8a4 = document.getElementById("q8a4");


q1a1.addEventListener("click", lovergirl);
q1a2.addEventListener("click", iwishyoulove);
q1a3.addEventListener("click", valentine);
q1a4.addEventListener("click", fromthestart);

q2a1.addEventListener("click", fromthestart);
q2a2.addEventListener("click", lovergirl);
q2a3.addEventListener("click", valentine);
q2a4.addEventListener("click", iwishyoulove);

q3a1.addEventListener("click", fromthestart);
q3a2.addEventListener("click", lovergirl);
q3a3.addEventListener("click", iwishyoulove);
q3a4.addEventListener("click", valentine);

q4a1.addEventListener("click", lovergirl);
q4a2.addEventListener("click", fromthestart);
q4a3.addEventListener("click", valentine);
q4a4.addEventListener("click", iwishyoulove);

q5a1.addEventListener("click", lovergirl);
q5a2.addEventListener("click", iwishyoulove);
q5a3.addEventListener("click", valentine);
q5a4.addEventListener("click", fromthestart);

q6a1.addEventListener("click", valentine);
q6a2.addEventListener("click", iwishyoulove);
q6a3.addEventListener("click", fromthestart);
q6a4.addEventListener("click", lovergirl);

q7a1.addEventListener("click", fromthestart);
q7a2.addEventListener("click", lovergirl);
q7a3.addEventListener("click", iwishyoulove);
q7a4.addEventListener("click", valentine);

q8a1.addEventListener("click", fromthestart);
q8a2.addEventListener("click", lovergirl);
q8a3.addEventListener("click", valentine);
q8a4.addEventListener("click", iwishyoulove);


function fromthestart () {
  fromthestartScore += 1;
  questionCount += 1;

  
  console.log("questionCount = " + questionCount + "fromthestartScore = " + fromthestartScore);

  if (questionCount == 8) {
    console.log("This quiz is done!")
    updateResult();
  }
}

function lovergirl () {
  lovergirlScore += 1;
  questionCount += 1;

  console.log("questionCount = " + questionCount + "lovergirlScore = " + lovergirlScore);

  if (questionCount == 8) {
    console.log("This quiz is done!")
    updateResult();
  }
}

function iwishyoulove () {
  iwishyouloveScore += 1;
  questionCount += 1;

  console.log("questionCount = " + questionCount + "iwishyouloveScore = " + iwishyouloveScore);

  if (questionCount == 8) {
    console.log("This quiz is done!")
    updateResult();
  }
}

function  valentine () {
  valentineScore += 1;
  questionCount += 1;

  console.log("questionCount = " + questionCount + "valentineScore = " + fromthestartScore);

  if (questionCount == 8) {
    console.log("This quiz is done!")
    updateResult();
  }
}


function updateResult () {
  if (fromthestartScore >= 4) {
    result.innerHTML = "You are 'From the Start'";
    console.log("You are 'From the Start'");
  } else if (lovergirlScore >= 4) {
    result.innerHTML = "You are 'Lover Girl'";
    console.log("You are 'Lover Girl'");
  } else if (iwishyouloveScore >= 4) {
    result.innerHTML = "You are 'I Wish You Love'";
    console.log("You are 'I Wish You Love'");
  } else if (valentineScore >= 4) {
    result.innerHTML = "You are 'Valentine'";
    console.log("You are 'Valentine'");
  }
}


var button = document.getElementById("restart");
button.addEventListener("click", restartquestionCount);
function restartquestionCount() {
  document.getElementById("restart").innerHTML = "restart";
  result.innerHTML = "You are a..."
  questionCount = 0;
  teaScore = 0;
  coffeeScore = 0;
 enableQuestions();
}

q1a1.addEventListener("click", disableQ1);
q1a2.addEventListener("click", disableQ1);
q1a3.addEventListener("click", disableQ1);
q1a4.addEventListener("click", disableQ1);

q2a1.addEventListener("click", disableQ2);
q2a2.addEventListener("click", disableQ2);
q2a3.addEventListener("click", disableQ2);
q2a4.addEventListener("click", disableQ2);

q3a1.addEventListener("click", disableQ3);
q3a2.addEventListener("click", disableQ3);
q3a3.addEventListener("click", disableQ3);
q3a4.addEventListener("click", disableQ3);

q4a1.addEventListener("click", disableQ4);
q4a2.addEventListener("click", disableQ4);
q4a3.addEventListener("click", disableQ4);
q4a4.addEventListener("click", disableQ4);

q5a1.addEventListener("click", disableQ5);
q5a2.addEventListener("click", disableQ5);
q5a3.addEventListener("click", disableQ5);
q5a4.addEventListener("click", disableQ5);

q6a1.addEventListener("click", disableQ6);
q6a2.addEventListener("click", disableQ6);
q6a3.addEventListener("click", disableQ6);
q6a4.addEventListener("click", disableQ6);

q7a1.addEventListener("click", disableQ7);
q7a2.addEventListener("click", disableQ7);
q7a3.addEventListener("click", disableQ7);
q7a4.addEventListener("click", disableQ7);

q8a1.addEventListener("click", disableQ8);
q8a2.addEventListener("click", disableQ8);
q8a3.addEventListener("click", disableQ8);
q8a4.addEventListener("click", disableQ8);


function disableQ1() {
  q1a1.disabled = true; 
  q1a2.disabled = true; 
  q1a3.disabled = true;
  q1a4.disabled = true;
}

function disableQ2() {
  q2a1.disabled = true; 
  q2a2.disabled = true; 
  q2a3.disabled = true;
  q2a4.disabled = true;
}

function disableQ3() {
  q3a1.disabled = true; 
  q3a2.disabled = true; 
  q3a3.disabled = true;
  q3a4.disabled = true;
}

function disableQ4() {
  q4a1.disabled = true; 
  q4a2.disabled = true; 
  q4a3.disabled = true;
  q4a4.disabled = true;
}

function disableQ5() {
  q5a1.disabled = true;
  q5a2.disabled = true;
  q5a3.disabled = true;
  q5a4.disabled = true;
}

function disableQ6() {
  q6a1.disabled = true;
  q6a2.disabled = true;
  q6a3.disabled = true;
  q6a4.disabled = true;
}

function disableQ7() {
  q7a1.disabled = true;
  q7a2.disabled = true;
  q7a3.disabled = true;
  q7a4.disabled = true;
}

function disableQ8() {
  q8a1.disabled = true;
  q8a2.disabled = true;
  q8a3.disabled = true;
  q8a4.disabled = true;
}


function enableQuestions() {
  q1a1.disabled = false; 
  q1a2.disabled = false;
  q1a3.disabled = false;
  q1a4.disabled = false;
  q2a1.disabled = false; 
  q2a2.disabled = false;
  q2a3.disabled = false;
  q2a4.disabled = false;
  q3a1.disabled = false; 
  q3a2.disabled = false;
  q3a3.disabled = false;
  q3a4.disabled = false;
  q4a1.disabled = false; 
  q4a2.disabled = false;
  q4a3.disabled = false;
  q4a4.disabled = false;
  q5a1.disabled = false;
  q5a2.disabled = false;
  q5a3.disabled = false;
  q5a4.disabled = false;
  q6a1.disabled = false;
  q6a2.disabled = false;
  q6a3.disabled = false;
  q6a4.disabled = false;
  q7a1.disabled = false;
  q7a2.disabled = false;
  q7a3.disabled = false;
  q7a4.disabled = false;
  q8a1.disabled = false;
  q8a2.disabled = false;
  q8a3.disabled = false;
  q8a4.disabled = false;
}















