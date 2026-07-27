// ==========================
// ELEMENTS
// ==========================

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const result = document.getElementById("result");
const music = document.getElementById("music");

document.addEventListener("click", () => {
    music.volume = 0.3;
    music.play().catch(() => {});
}, { once: true });
const card = document.querySelector(".card");
const cat = document.querySelector(".cat");

// ==========================
// MUSIC
// ==========================

document.body.addEventListener("click", () => {

    music.volume = 0.35;

    music.play().catch(() => {});

}, { once:true });

// ==========================
// NO BUTTON ESCAPE
// ==========================

const buttonArea = document.querySelector(".buttons");

function moveNoButton(){

    const maxX = buttonArea.clientWidth - noBtn.offsetWidth;
    const maxY = buttonArea.clientHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// ==========================
// YES BUTTON
// ==========================

yesBtn.addEventListener("click", ()=>{

    result.style.display = "block";

    card.style.transform = "scale(1.04)";

    cat.style.animation = "catHappy .4s infinite";

    createHearts();

});

// ==========================
// HEART RAIN
// ==========================

function createHearts(){

    for(let i=0;i<100;i++){

        setTimeout(()=>{

            const heart = document.createElement("div");

            heart.className = "heart";

            const hearts = ["❤️","💖","💕","💘","💝","💗"];

            heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

            heart.style.left = Math.random()*100+"vw";

            heart.style.fontSize =
            (20+Math.random()*35)+"px";

            document.body.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },5000);

        },i*55);

    }

}

// ==========================
// CAT HAPPY ANIMATION
// ==========================

const style = document.createElement("style");

style.innerHTML = `

@keyframes catHappy{

0%{
transform:rotate(-5deg) scale(1);
}

25%{
transform:rotate(5deg) scale(1.05);
}

50%{
transform:rotate(-5deg) scale(1.1);
}

75%{
transform:rotate(5deg) scale(1.05);
}

100%{
transform:rotate(-5deg) scale(1);
}

}

`;

document.head.appendChild(style);
// ==========================
// SAKURA PETALS
// ==========================

function createPetals(){

setInterval(()=>{

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML=["🌸","💮","🌺"][Math.floor(Math.random()*3)];

petal.style.left=Math.random()*100+"vw";

petal.style.animationDuration=
(5+Math.random()*5)+"s";

petal.style.fontSize=
(18+Math.random()*25)+"px";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},10000);

},350);

}

createPetals();


// ==========================
// POPUP
// ==========================

const popup=document.getElementById("popup");

yesBtn.addEventListener("click",()=>{

setTimeout(()=>{

popup.classList.add("show");

},1200);

});


// ==========================
// SCREEN FLASH
// ==========================

yesBtn.addEventListener("click",()=>{

document.body.animate([

{

filter:"brightness(1)"

},

{

filter:"brightness(2)"

},

{

filter:"brightness(1)"

}

],{

duration:500

});

});

// ==========================
// SIMPLE CONFETTI
// ==========================

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettis = [];

function makeConfetti(){

for(let i=0;i<150;i++){

confettis.push({

x:Math.random()*canvas.width,

y:-20,

size:5+Math.random()*8,

speed:2+Math.random()*5,

color:[
"#ff4d88",
"#ffcc00",
"#00d4ff",
"#8cff66",
"#ffffff"
][Math.floor(Math.random()*5)],

angle:Math.random()*360

});

}

}

function drawConfetti(){

ctx.clearRect(0,0,canvas.width,canvas.height);

confettis.forEach(c=>{

ctx.save();

ctx.translate(c.x,c.y);

ctx.rotate(c.angle);

ctx.fillStyle=c.color;

ctx.fillRect(-c.size/2,-c.size/2,c.size,c.size);

ctx.restore();

c.y+=c.speed;

c.angle+=0.05;

});

requestAnimationFrame(drawConfetti);

}

yesBtn.addEventListener("click",()=>{

makeConfetti();

});

drawConfetti();

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

});