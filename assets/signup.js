

const form = document.querySelector("form");


form.onsubmit = async (e) =>{
const fname = document.getElementById("text").value;
const email = document.getElementById("email").value;
const pwd = document.getElementById("password").value;
    e.preventDefault()

    const res = await fetch("https://agrofarms.cloud/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "fullname": fname,
            "email": email,
            "password": pwd,
            "device_name": "web"
        })
    });

    if(!res.ok){
        alert((await res.json()).message);
        return;
    }

    const data = await res.json();
    console.log(data);
    sessionStorage.setItem("token", data.data.token);

    location.href  = "../";

}