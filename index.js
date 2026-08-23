let arr= [  ];
let newtaskid=null;

let saveddata= localStorage.getItem("abc");

if(saveddata){
    arr= JSON.parse(saveddata);
} 
function saveTask(){
    localStorage.setItem("abc",JSON.stringify(arr));
}
function render(){
    const columns= document.querySelectorAll('.column');
    columns.forEach(column=>{
        const columnstatus= column.dataset.status;
        const listcontainer= column.querySelector('.task-list');

        listcontainer.innerHTML='';
        const matchingtasks= arr.filter((el)=>{
           return el.status==columnstatus; 
        })

        matchingtasks.forEach((task)=>{
            const card= document.createElement('div');
            card.classList.add('task-card');
            
            const idnum= document.createElement('h3');
            idnum.textContent= task.id;
            const taskname= document.createElement('p');
            taskname.textContent= task.title;
            card.appendChild(idnum);
            card.appendChild(taskname);
            listcontainer.appendChild(card);
            card.addEventListener("dragstart",()=>{
                newtaskid= task.id;
            })
            card.draggable=true;
        })
    })
}

let columns= document.querySelectorAll('.column');
columns.forEach((column)=>{
   column.addEventListener("dragover",(e)=>{
       e.preventDefault();
   })

   column.addEventListener("drop",()=>{
     let newstatus= column.dataset.status;

     let req_card= arr.find((el)=>{
        return el.id===newtaskid;
     })

     if(req_card){
        req_card.status= newstatus;
        saveTask();
        render();
     }
   })
})


render();

const taskform = document.getElementById("task-form");
const inpTask= document.getElementById("task");
 
taskform.addEventListener("submit",(e)=>{
    e.preventDefault();

    let task= inpTask.value;
    if(task=='') return;

    let newTask= {
        id: Date.now().toString(),
        title: task,
        status: "to-do"
    }
    inpTask.value='';

    arr.push(newTask);
    saveTask();
    render();

})


