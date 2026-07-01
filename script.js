function showMessage(){

document.getElementById("pesan").innerHTML =
"🎉 Semoga hariku selalu dipenuhi kebahagiaan, tawa, dan cinta.❤️";

}

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="💖";

heart.classList.add("heart");

document.body.appendChild(heart);

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=
Math.random()*20+20+"px";

setTimeout(()=>{
heart.remove();
},6000);

},350);

const text="🎂 Happy Birthday Moza ❤️";

let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typing,120);

}

}

typing();

window.onload=function(){

setTimeout(()=>{

document.getElementById("loading").style.opacity="0";

setTimeout(()=>{

document.getElementById("loading").style.display="none";

},1000);

},3000);

}

function playMusic(){

const music=document.getElementById("music");

music.play();

}

setInterval(()=>{

const c=document.createElement("div");

c.className="conf";

document.body.appendChild(c);

c.style.left=Math.random()*100+"vw";

c.style.background=
`hsl(${Math.random()*360},100%,70%)`;

setTimeout(()=>{

c.remove();

},5000);

},120);

document.onmousemove=(e)=>{

cursor.style.left=e.clientX+"px";

cursor.style.top=e.clientY+"px";

}

const emoji=["💖","🌸","✨","🎂","🎈"];

setInterval(()=>{

const e=document.createElement("div");

e.innerHTML=emoji[Math.floor(Math.random()*emoji.length)];

e.style.position="fixed";

e.style.left=Math.random()*100+"vw";

e.style.top="-30px";

e.style.fontSize="30px";

e.style.animation="fall 6s linear";

document.body.appendChild(e);

setTimeout(()=>{

e.remove();

},6000);

},800);

function showLetter(){
    document.getElementById("letter").classList.remove("hidden");
}

const target = new Date("2011-29-04 00:00:00");

setInterval(() => {
    const now = new Date();
    const diff = target - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("countdown").innerHTML =
    "🎂 " + days + " Hari Lagi";
},1000);