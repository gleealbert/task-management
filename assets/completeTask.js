

async function isCompleted(id, e) {
    e.preventDefault();
    
    const url = `https://agrofarms.cloud/api/tasks/${id}/complete`;
    const token = sessionStorage.getItem("token");
    console.log(token);

    const res = await fetch(url, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
        "status": "completed"
            
        })
    })

    if(!res.ok){
        throw new Error("failed to complete taskt: ", `${res.status}`);
        console.log(`${res.status}`);
    }

    location.href = "./"
    
    const taskElement = document.getElementById("status");
    updateTaskStyle(taskElement, res.status);
//    console.log(id);
}


function updateTaskStyle(element, status) {

  if (!element) {
    console.error("Element not found!");
    return;
  }

  element.classList.remove('status-pending', 'status-completed');
 
  if (status === 'completed') {
    element.classList.add('status-completed');
    element.innerHTML = 'Completed';
  } else {
   
    element.classList.add('status-pending');
    element.innerHTML = 'Pending';
  }
}