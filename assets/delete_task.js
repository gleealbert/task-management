

 async function deleteTask(taskId)  {
    // return confirm("Are you sure you want to delete this task");
    const url = `https://agrofarms.cloud/api/tasks/${taskId}`;
    const token = sessionStorage.getItem("token");

    try{
        const res = await fetch(url, {
            method: "DELETE",
            headers: {"Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        if(!res.ok){
            const err = await res.json();
            throw new Error(err.message);
        }
        
        location.reload();
    }catch(error){
        console.error('error deleting data', error);
    }  
}   
