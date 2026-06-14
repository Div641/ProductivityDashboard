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