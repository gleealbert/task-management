async function getTasks() {

    const display = document.getElementById("display");
    const token = sessionStorage.getItem("token");

    const res = await fetch("https://agrofarms.cloud/api/tasks", {
        method: "GET",
        headers: {  
            "Authorization":`Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });


    if(!res.ok){
        console.log((await res.json()).message);
    }

    const data = await res.json();
    data.data.forEach(todo => {
        display.innerHTML += `
    <tr class="hover:bg-slate-50/70 transition-colors">
        <td class="px-6 py-4 font-medium text-slate-900 max-w-xs truncate">
            ${todo.title}
        </td>
        <td class="px-6 py-4 font-medium text-slate-900 max-w-xs truncate">
            ${todo.description}
        </td>

        <td class="px-6 py-4 whitespace-nowrap">
            <span id="status" class="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-800 border border-amber-200/60">
                ${todo.status}
            </span>
        </td>
        <td class="px-6 py-4 whitespace-nowrap text-slate-500">${todo.task_date}</td>
        <td class="px-6 py-4 whitespace-nowrap text-slate-500">${todo.task_time}</td>
        <td class="px-6 py-4 whitespace-nowrap text-right text-xs font-medium">
            <a href="" onclick="isCompleted('${todo.id}', event)" class=" w-4 h-2 hover:text-indigo-500 pr-5">

                <i class="fas fa-check"></i>
            </a>
    
            <a href="./editTask.html?id=${todo.id}&title=${todo.title}&description=${todo.description}&date=${todo.task_date}&time=${todo.task_time}" class="text-indigo-600 hover:text-indigo-900 mr-3">Edit</a>
            <a href="#" class="text-slate-400 hover:text-rose-600" onclick="deleteTask('${todo.id}')" >Delete</a>
        </td>
    </tr> 
    `;
    });
    
}

window.onload = () =>{
        if(!sessionStorage.getItem("token")){
        window.location.href = "../auth/login.html";
    }
    getTasks();
    
}




