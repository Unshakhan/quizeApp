// ------------array of object 
var quiz = [
  {
    question: "1: What does HTML stand for?",
    option1: "Home Tool Markup Language",
    option2: "Hyper Text Markup Language",
    option3: "Hyperlinks and Text Markup Language",
    option4: "Hyper Text Makeup Language",
    answer: "Hyper Text Markup Language",
  },
  {
    question: "2: Which HTML tag is used to define an internal style sheet?",
    option1: "link",
    option2: "script",
    option3: "css",
    option4: "style",
    answer: "style",
  },
  {
    question: "3: Which of the following is a JavaScript data type?",
    option1: "Number",
    option2: "Boolean",
    option3: "String",
    option4: "All of the above",
    answer: "All of the above",
  },
  {
    question: "4: How do you write 'Hello World' in an alert box?",
    option1: "msg('Hello World');",
    option2: "alertBox('Hello World');",
    option3: "alert('Hello World');",
    option4: "msgBox('Hello World');",
    answer: "alert('Hello World');",
  },
  {
    question: "5: Which operator is used to assign a value to a variable?",
    option1: "=",
    option2: "==",
    option3: "===",
    option4: "!=",
    answer: "=",
  },
  {
    question: "6: How do you create a function in JavaScript?",
    option1: "function:myFunction()",
    option2: "function myFunction()",
    option3: "function = myFunction()",
    option4: "create myFunction()",
    answer: "function myFunction()",
  },
  {
    question: "7: How do you call a function named 'myFunction'?",
    option1: "call function myFunction()",
    option2: "call myFunction()",
    option3: "myFunction()",
    option4: "run myFunction()",
    answer: "myFunction()",
  },
  {
    question: "8: How can you add a comment in JavaScript?",
    option1: "// This is a comment",
option2: "&lt;!-- This is a comment --&gt;",
    option3: "# This is a comment",
    option4: "/* This is a comment */",
    answer: "// This is a comment",
  },
  {
    question: "9: Which event occurs when the user clicks on an HTML element?",
    option1: "onmouseover",
    option2: "onchange",
    option3: "onclick",
    option4: "onmouseclick",
    answer: "onclick",
  },
  {
    question: "10: Which built-in method combines the text of two strings and returns a new string?",
    option1: "append()",
    option2: "concat()",
    option3: "attach()",
    option4: "combine()",
    answer: "concat()",
  }
];

var container = document.getElementsByClassName("container")[0] //get main container
var questions = document.getElementById("questions"); //cards div
var nextBtn= document.getElementById("nextBtn") //get button
var index = 0;
var score = 0;
var percentage=0;

//next btn function
function renderQuiz() {
    if(index === quiz.length-1){
        nextBtn.innerHTML= "Submit"
    }
    if(!quiz[index]){
      percentage = Math.round((score / (quiz.length * 2)) * 100); 
      // Decide pass/fail: pass if percentage > 70 (change to >= 70 if you want 70 to pass)
        var passed = percentage > 69;

        // Choose classes & message
        var resultClass = passed ? "result-card pass" : "result-card fail";
        var resultTitle = passed ? "Congratulations — You pass!" : "You fail";
        var resultText = passed
          ? "Great job! Keep learning and improving."
          : "Better luck next time.";
            if (passed) {
        document.body.style.backgroundImage = "url('https://i.pinimg.com/originals/68/76/99/6876997dc65574ca06b6f369a3756d54.gif')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundRepeat = "no-repeat";
    } else {
        document.body.style.backgroundImage = "none"; // Fail → remove GIF
    }
     var headerBg = passed ? "green" : "red";
    var headerTextColor = "white";
        // console.log(score);
        
// container.style.display = "none"
  
        container.innerHTML=`
        <div class="card text-center">
  <div class="card-header"   style="background:${headerBg}; color:${headerTextColor}; font-size:20px;">
    JAVASCRIPT Quiz
  </div>
  <div class="card-body">
    <h5 class="card-title">${percentage} %</h5>
     <p class="card-text">You scored ${score} out of 20</p>
     <p class="card-text">${resultTitle}</p>
    <p class="card-text">${resultText}</p>
    <a href="" class="btn btn-primary">Retake</a>
  </div>
 
</div>`
        
        return
    }
  questions.innerHTML = `
<div id="question">${quiz[index].question}</div>

        <ul class="list-group">
          <li class="list-group-item">
            <input onclick="nextEnabled()" 
              class="form-check-input me-1"
              type="radio"
              name="listGroupRadio"
              value="${quiz[index].option1}"
              id="firstRadio"
            />
            <label class="form-check-label" for="firstRadio">${quiz[index].option1}</label>
          </li>
          <li class="list-group-item">
            <input onclick="nextEnabled()" 
              class="form-check-input me-1"
              type="radio"
              name="listGroupRadio"
              value="${quiz[index].option2}"
              id="secondRadio"
            />
            <label class="form-check-label" for="secondRadio"
              >${quiz[index].option2}</label
            >
          </li>
          <li class="list-group-item">
            <input onclick="nextEnabled()" 
              class="form-check-input me-1"
              type="radio"
              name="listGroupRadio"
              value="${quiz[index].option3}"
              id="thirdRadio"
            />
            <label class="form-check-label" for="thirdRadio">${quiz[index].option3}</label>
          </li>
          <li class="list-group-item">
            <input onclick="nextEnabled()" 
              class="form-check-input me-1"
              type="radio"
              name="listGroupRadio"
              value="${quiz[index].option4}"
              id="forthRadio"
            />
            <label class="form-check-label" for="forthRadio">${quiz[index].option4}</label>
          </li>
        </ul>
`;
 nextBtn.disabled= true
//   previousEnabled();
// index++
}

renderQuiz();

function nextEnabled(){
  index++
    previousEnabled()
//  nextBtn.removeAttribute("disabled")
 nextBtn.disabled= false

 var options=document.getElementsByClassName("form-check-input")
 for(var i=0; i< options.length; i++){
    // console.log(options[i].checked);

    if(options[i].checked){
        // console.log(options[i].value);
        // console.log(quiz[index-1].answer);
        if(options[i].value===quiz[index-1].answer){
             score += 2;
             percentage = (score / 20) * 100;
console.log(percentage);
        }
        
    }
 } 
}

previousBtn = document.getElementById("previousBtn");

// Add listener **once**
previousBtn.addEventListener("click", function(){
  //  if(index === quiz.length-1){
       
  //   }
    if(index > 0){
        index--;
        console.log(index);
        renderQuiz();   
    }
     if(index== 0){
       previousBtn.disabled = true
       console.log(previousBtn);
    }
 
});


// Enable/disable previous button inside renderQuiz
function previousEnabled(){
    previousBtn.disabled = false
    
}
// container.style.display ="none"
function hideform(){
  var name = document.getElementById("floatingInput").value
  var email = document.getElementById("floatingemail").value
  var password = document.getElementById("floatingPassword").value
 
 if(!name){
  Swal.fire("Plz Enter your name!");
 }else if(!email){
 Swal.fire("Plz Enter your email!");
 }else if(!email.includes("@")){
  Swal.fire("Email must contain @ !");
}else if(!password){
 Swal.fire("Plz Enter your email!");
 }else{
    window.open("quize.html")
 }
  // var form=document.getElementsByClassName("form")[0]
  // console.log(form);
  //  window.open("quize.html","width=420,height=380, left=500,top=500")
  // form.style.display ="none"
  // container.style.display ="block"
  // container.style.display ="flex"
}
