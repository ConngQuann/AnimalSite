let hideBox = document.getElementById('hide');
let imail = document.getElementById('email');
let ipass = document.getElementById('pass');
let uuser = document.getElementById('up-user');
let umail = document.getElementById('up-email');
let upass = document.getElementById('up-pass');
let ucheck = document.getElementById('up-check');
let errIpass = document.getElementById('err-ipass');
let errImail = document.getElementById('err-imail');
let errUser = document.getElementById('err-user');
let errEmail = document.getElementById('err-email');
let errPass = document.getElementById('err-pass');
let errcheck = document.getElementById('err-check');
let suc = document.getElementById('insuc')
let curname = ""
let hi = document.getElementById('hello')

let vis = 1;
if (hideBox) {
    hideBox.style.display = "none";
}

function hide() {
    if (!hideBox) return;
    if (vis === 0) {
        vis = 1;
        hideBox.style.display = "none";
    } else {
        vis = 0;
        hideBox.style.display = "flex";
    }
}

function Up(event) {
    event.preventDefault();
    errUser.style.display = "none";
    errEmail.style.display = "none";
    errPass.style.display = "none";
    errcheck.style.display = "none";
    let isValid = true;

    if (uuser.value.trim() === "") {
        errUser.style.display = "block";
        isValid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (umail.value.trim() === "" || !emailRegex.test(umail.value.trim())) {
        errEmail.style.display = "block";
        isValid = false;
    }
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{4,}$/;
    if (upass.value === "" || !passRegex.test(upass.value)) {
        errPass.style.display = "block";
        isValid = false;
    }
    if (!ucheck.checked){
        errcheck.style.display = "block";
        isValid = false;
    }
    if (!isValid) {
        suc.innerText = "Sign Up"
        suc.style.color = "#ffffff"
        return;
    }

    let tempsave = JSON.parse(localStorage.getItem("users")) || [];
    for (let i = 0; i < tempsave.length; i++) {
        if (umail.value.trim() === tempsave[i].Email) {
            errEmail.innerText = "Invalid email (Already exists)";
            errEmail.style.display = "block";
            return;
        }
    }
    tempsave.push({
        Name: uuser.value.trim(),
        Email: umail.value.trim(),
        Password: upass.value,
    });
    localStorage.setItem("users", JSON.stringify(tempsave));
    suc.innerText = "Sign Up Success!"
    suc.style.color = "#6fff4d"
    event.target.reset();
}
function In(event) {
    event.preventDefault();
    if (imail.value == "" || ipass.value == "") {
        errImail.style.display = "block";
        errIpass.style.display = "block";
        imail.value = "";
        ipass.value = "";
    } else {
        let tempsave = JSON.parse(localStorage.getItem("users")) || [];
        for (let i of tempsave) {
            if (imail.value === i.Email && ipass.value === i.Password) {
                imail.value = "";
                ipass.value = "";
                curname = i.Name
                localStorage.setItem("Current-Name",JSON.stringify(curname))
                window.location.href = "zcow.html";
                return;
            }
        }
        errImail.style.display = "block";
        errIpass.style.display = "block";
        imail.value = "";
        ipass.value = "";
    }
}

function showAlert(message, isError = false) {
    const alertBox = document.getElementById("custom-alert");
    if (!alertBox) return;
    alertBox.innerText = message;
    if (isError) {
        alertBox.style.color = "#ff4d4d";
        alertBox.style.borderColor = "#ff4d4d";
    } else {
        alertBox.style.color = "#4ade80";
        alertBox.style.borderColor = "#4ade80";
    }
    alertBox.classList.add("show");
    setTimeout(() => {
        alertBox.classList.remove("show");
    }, 3000);
}
    curname = JSON.parse(localStorage.getItem("Current-Name"))
    hi.innerHTML = "Welcome, " + curname

