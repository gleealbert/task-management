const form = document.querySelector('form');





form.onsubmit = async(e) => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;


    e.preventDefault();

    const res = await fetch("https://agrofarms.cloud/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "email": email,
            "password": password
        })

    });

    if(!res.ok){
        alert((await res.json()).message);
        return;
    }

    const data = await res.json();
    sessionStorage.setItem("token", data.data.token);


    location.href  = "../";

}

// window.onload = () => {
//     if(sessionStorage.getItem("token")){
//  location.href  = "../";
//     }
// }