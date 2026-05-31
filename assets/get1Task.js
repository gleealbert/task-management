
    const task = new URLSearchParams(window.location.search);



    const title = task.get('title');
    const description = task.get('description');
    const date = new Date(task.get('date'));
    const time = task.get('time');


    const task_title = document.getElementById("title").value = title;
    const task_description = document.getElementById("description").value = description;
    const task_date = document.getElementById("date").value = date.toISOString().split("T")[0];
    const task_time = document.getElementById("time").value = time;








