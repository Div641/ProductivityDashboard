// ---------HOME PAGE-----------

function openCards(){
        var allElems = document.querySelectorAll('.elem')
        var fullElemPage = document.querySelectorAll('.fullElem')
        var fullElemsPageBackBtn=document.querySelectorAll('.fullElem .back')

        // card pr click krne pe page khule
        allElems.forEach(function(elem) {
            elem.addEventListener('click', function() {
                fullElemPage[elem.id].style.display= 'block' ;
            })
        })

        // close dabane pe page close ho n vapas main page pr aa jao
        fullElemsPageBackBtn.forEach(function(back) {
            back.addEventListener('click', function() {
                fullElemPage[back.id].style.display= 'none' 
            })
        })
}

openCards();


//---------TO-DO LIST PAGE-----------
function todoList(){
    let form = document.querySelector('.addTask form');
    let taskInp= document.querySelector('#task-input');
    let taskDetailsInp = document.querySelector('.addTask form textarea');
    let taskCheckbox= document.querySelector('.addTask form .mark-imp #checkbox');

   
    var currTask=JSON.parse(localStorage.getItem('currTask')) || [];
    
    // if(localStorage.getItem('currTask')){
    //     currTask= JSON.parse(localStorage.getItem('currTask'));
    // }
    // else{
    //     console.log('no task');
    // }

    function renderTask(){
        let sum='';
        let allTask=document.querySelector('.allTask ');

        currTask.forEach(function(elem,idx){
            sum +=`<div class="task">
                                <h5>${elem.task}
                                <span>${elem.imp ? 'imp' : ''}</span>
                                </h5>
                                <button id=${idx} >Mark as Completed</button>
                            </div>`
        })

        allTask.innerHTML = sum;
        localStorage.setItem('currTask',JSON.stringify(currTask));


        var markAsCompleteBtn= document.querySelectorAll('.allTask .task button');

    markAsCompleteBtn.forEach(function(btn){
        btn.addEventListener('click', function(){
            let idx = Number(btn.id);
            currTask.splice(idx, 1);
            renderTask();
            
        }) 
    })

    }

    renderTask();

    form.addEventListener('submit', function(e){
        e.preventDefault();
        if (taskInp.value.trim() === '') return;

        currTask.push({
            // id:Date.now(),
            task:taskInp.value,
            details:taskDetailsInp.value,
            imp:taskCheckbox.checked
        })
        renderTask();
        
        taskInp.value='';
        taskDetailsInp.value='';
        taskCheckbox.checked=false;

        
    })

}

todoList();

//---------DAILY PLANNER PAGE-----------

 function dailyPlanner(){
    var hours=Array.from({length:18},(elem,idx)=>`${6+idx}:00 - ${7+idx}:00`)
 
    var dayPlanData=JSON.parse(localStorage.getItem('dayPlanData')) || {}
    
    var dayPlanner = document.querySelector('.day-planner');
    
    var wholeDaySum=''
    hours.forEach(function(elem,idx) {
        
        var savedData= dayPlanData[idx] || '';
        
        wholeDaySum += `<div class="time-slots">
        <p>${elem}</p>
        <input id=${idx} type="text" placeholder="..." value="${savedData}" autoComplete="off">
        </div>`
        })
        
        var dayPlannerInput=document.querySelectorAll('.day-planner .time-slots input');
        
    dayPlanner.innerHTML= wholeDaySum;

    dayPlannerInput.forEach(function(elem){
        elem.addEventListener('input', function(){
            dayPlanData[elem.id]= elem.value;
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData));
        })
    })
 }

 dailyPlanner();

 //---------MOTIVATIONAL QUOTE PAGE-----------

function motivationContent() {
    var Mquote= document.querySelector('.notibody h3');
    var Mauthor= document.querySelector('.notibody h4');

    async function fetchQuote() {
        try{
            let quote =await fetch("https://dummyjson.com/quotes/random")
            let quoteData= await quote.json();

            Mquote.innerHTML= quoteData.quote;
            Mauthor.innerHTML= quoteData.author;
        } catch(err) {
            console.error(err);
        }
    }

    fetchQuote();
}

motivationContent();

//---------POMODORO TIMER PAGE-------------

function pomodoro(){
    let timeLeft = 25 * 60;

var timer= document.querySelector(".pomo-timer .centre h3");
var pomodoro= document.querySelector(".pomo-timer .top-bar .pomo");
var shortBreak= document.querySelector(".pomo-timer .top-bar .sBreak");
var longBreak= document.querySelector(".pomo-timer .top-bar .lBreak");

pomodoro.addEventListener("click", () => {
    timeLeft = 25 * 60;
    timer.innerHTML = "25:00";
});

shortBreak.addEventListener("click", () => {
    timeLeft = 5 * 60;
    timer.innerHTML = "05:00";
});

longBreak.addEventListener("click", () => {
    timeLeft = 15 * 60;
    timer.innerHTML = "15:00";
});

const buttons = document.querySelectorAll(".top-bar button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
    });
});

const startBtn = document.querySelector(".start");
const pauseBtn = document.querySelector(".pause");
const resetBtn = document.querySelector(".reset");

let interval = null;

// Display timer in mm:ss format
function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timer.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");
}

// Start timer
startBtn.addEventListener("click", () => {

    // Prevent multiple intervals
    if (interval) return;

    interval = setInterval(() => {

        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(interval);
            interval = null;
        }

    }, 1000);

});


pauseBtn.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
});


resetBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    if (pomodoro.classList.contains("active")) {
        timeLeft = 25 * 60;
    }
    else if (shortBreak.classList.contains("active")) {
        timeLeft = 5 * 60;
    }
    else if (longBreak.classList.contains("active")) {
        timeLeft = 15 * 60;
    }

    updateDisplay();
});

//if a timer is running and the user switches the tab, it should reset and stop 

pomodoro.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    timeLeft = 25 * 60;
    updateDisplay();
});

shortBreak.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    timeLeft = 5 * 60;
    updateDisplay();
});

longBreak.addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
    timeLeft = 15 * 60;
    updateDisplay();
});


}

pomodoro();