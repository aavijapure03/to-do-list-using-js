var taskEle = document.querySelector('.container .input-field input')
var btn = document.querySelector('.container .input-field button')
var listEle = document.querySelector('.container .list-items')
var taskList = []

btn.addEventListener('click',()=>{
    if(taskEle.value === ''){
        alert('You have not entered the task, Enter it!!!')
        return
    }
    taskList.push(taskEle.value)
    addList()
    taskEle.value = ''
})

function addList(){
    listEle.innerHTML = ''
    if(taskList.length === 0){
        var pEle = document.createElement('p')
        pEle.classList.add('disable')
        pEle.innerHTML = 'No task right now...'
        listEle.appendChild(pEle)
    }
    else{
        for(let i=0; i<taskList.length; i++){
            let taskBar = document.createElement('div')
            taskBar.classList.add('task')

            let taskDetailsEle = document.createElement('div')
            taskDetailsEle.classList.add('task-details')

            let checkIcon = document.createElement('i')
            checkIcon.classList.add('fa-regular')
            checkIcon.classList.add('fa-circle') 

            checkIcon.setAttribute('title','Completed Task')
            checkIcon.addEventListener('click',()=>{
                if(checkIcon.classList.contains('fa-circle')){
                checkIcon.classList.remove('fa-circle')
                checkIcon.classList.add('fa-circle-check')
                taskDetailsEle.classList.add('checked')
                checkIcon.setAttribute('title','Incomplete Task')
                }
                else if(checkIcon.classList.contains('fa-circle-check')){
                    checkIcon.classList.remove('fa-circle-check')
                    checkIcon.classList.add('fa-circle')
                    taskDetailsEle.classList.remove('checked')
                    checkIcon.setAttribute('title','Completed Task')
                }
            })

            taskDetailsEle.appendChild(checkIcon)

            let pEle = document.createElement('p')
            pEle.innerHTML = taskList[i]

            taskDetailsEle.appendChild(pEle)

            taskBar.appendChild(taskDetailsEle)
            let deleteIcon = document.createElement('i')
            deleteIcon.classList.add('fa-solid')
            deleteIcon.classList.add('fa-trash-can')

            deleteIcon.setAttribute('title','Delete Task')
            deleteIcon.addEventListener('click',()=>{
                taskBar.remove()
            })
            taskBar.appendChild(deleteIcon)

            listEle.appendChild(taskBar)
        }
    }
}
addList()