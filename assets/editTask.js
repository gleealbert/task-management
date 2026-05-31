const form = document.querySelector("form");


form.onsubmit =  async(e)=>{
    e.preventDefault();
    const id = task.get('id');
    const task_title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    let token = sessionStorage.getItem("token");

    console.log(token);
    const res = await fetch(`https://agrofarms.cloud/api/tasks/${id}`, {
        method: "PUT",
        headers: {
            
            "Authorization":`Bearer ${token}`,
            "Content-Type": "application/json"},
            body: JSON.stringify({
            "title": task_title,
            "description": description,
            "task_date": date,
            "task_time": time,
            "alarm_enabled": true,
            "status": "pending"
        })

    });

    if(!res.ok){
        alert((await res.json()).message);
        return;
    }

    location.href = "./"
}

const close_task = document.getElementById("close-edit")

close_task.addEventListener("click", (e)=>{
    e.preventDefault();
    alert('close')

    location.href = "./";
})