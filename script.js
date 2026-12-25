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
let darkswitch = 0
let hi = document.getElementById('hello')
let HEY = document.getElementById('hey')
let accs = document.getElementById('accs')
let Dark = document.getElementById('dark')
let Acctab = document.getElementById('acctab')
let accclose = document.getElementById('closeacc')
let Abttab = document.getElementById('abttab')
let abtclose = document.getElementById('closeabt')
let Contab = document.getElementById('contab')
let conclose = document.getElementById('closecon')
let Searchtab = document.getElementById('searchtab');
let searchclose = document.getElementById('closesearch');
let aniclose = document.getElementById('closeani')
let Anitab = document.getElementById('anitab')
let nameani = document.getElementById('aniname')
let desani = document.getElementById('anides')
let imgani = document.getElementById('aniimg')
let animallist = [
    {name: 'Bald Eagle', 
     des:"Bald eagles are large, powerful birds of prey known for their keen eyesight, strong talons, and not being bald.",
     img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEoQkbso9bbWLUApxuGLbBhNzzT8Qbq-URQSc-f2TEBQ&s=10"},

        {name: 'Monarch Butterfly', 
         des:"Monarch Butterflies are pollinators known for their vibrant orange and brown wings. They are also poisonous and shouldn't be eaten.",
         img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkkPN672kKX05bnOGZBa92f5444NY4rKBSBOl0uiQ63A&s=10"},

            {name: 'Bluefin Tuna', 
             des:"Bluefin Tunas are large, warm-blooded carnivorous fish whose biology forces them to an eternity of swimming.",
             img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTu3uAHfGzZBMNz3Z61CP0DsyrnWhwgk3JWinJzoZDJCQ&s=10"},
                
                {name: 'Cow', 
                 des:"Cows are large herbivorous mammals known for their calm nature, four-chambered stomachs, and delicious beef.",
                 img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSltTG6rsDI7047eXWm1-4YlBzk6lmSrmK_HN5OanBphQ&s=10"},
]           
let searching = ""
let searchInput = document.getElementById('searchinpu');
let searchResults = document.getElementById('searchresults');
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
    curname = JSON.parse(localStorage.getItem("Current-Name"))
    if (hi && curname) {
    hi.innerHTML = "Welcome, " + curname;
    }

    curname = JSON.parse(localStorage.getItem("Current-Name"))
    if (HEY && curname) {
    HEY.innerHTML = "Hey there, " + curname;
    }

    function Account(){
        Acctab.style.right = "0"
        accclose.classList.add('open')
        DDark()
    }

    function Closeacc(){
        Acctab.style.right = "-85%"
        accclose.classList.remove('open')
        DDark()
    }

    function DDark(){
        if (darkswitch === 0){
        darkswitch = 1
        Dark.style.display="block"
        document.body.style.overflow = "hidden"
    }
        else {
        darkswitch = 0
        Dark.style.display="none"
        document.body.style.overflow = "auto"
        }
    }

    function About(){
        Abttab.style.right = "-10px"
        abtclose.classList.add('open')
        DDark()
    }

    function Closeabt(){
        Abttab.style.right = "-85%"
        abtclose.classList.remove('open')
        DDark()
    }

    function Contact(){
        Contab.style.right = "-10px"
        conclose.classList.add('open')
        DDark()
    }

    function Closecon(){
        Contab.style.right = "-85%"
        conclose.classList.remove('open')
        DDark()
    }

    function Animal() {
    for (let i of animallist) {
        if (i.name === searching) {
            nameani.innerText = i.name;
            desani.innerText = i.des;
            imgani.src = i.img;
            Anitab.style.right = "-10px";
            aniclose.classList.add('open');
            DDark();
            break;
        }
    }
}

    function Closeani(){
        Anitab.style.right = "-85%"
        aniclose.classList.remove('open')
        DDark()
    }

    function Show (shown){
        searching = shown
        Animal()
    }

    function Search() {
    Searchtab.style.right = "0";
    searchclose.classList.add('open');
    DDark();
    }

if (searchInput) {
    searchInput.addEventListener('input', function () {
        let query = searchInput.value.trim().toLowerCase();
        searchResults.innerHTML = "";
        if (query === "") return;
        let matches = animallist.filter(animal => animal.name.toLowerCase().includes(query));
        if (matches.length === 0) {
            searchResults.innerHTML = '<p style="color: #ff4d4d; margin: 5px 0;">No animals found.</p>';
            return;}
        for (let animal of matches) {
            let btn = document.createElement('button');
            btn.className = 'logbtn';
            btn.style.height = '45px';
            btn.style.marginTop = '8px';
            btn.innerText = animal.name;
            btn.onclick = function () {
            Closesearch();
            Show(animal.name);
            };
            searchResults.appendChild(btn);
        }
    });}

function Closesearch() {
    Searchtab.style.right = "-100%";
    searchclose.classList.remove('open');
    if (searchInput) searchInput.value = "";
    if (searchResults) searchResults.innerHTML = "";
    DDark();
}