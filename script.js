// ===============================
// SPECIAL B'DAY V3 FINAL
// PART 1
// ===============================

const giftButton = document.getElementById("giftButton");
const overlay = document.getElementById("cinematicOverlay");
const introText = document.getElementById("introText");
const giftBox = document.getElementById("giftBox");
const music = document.getElementById("bgMusic");

const memorySection = document.getElementById("memorySection");
const memoryImage = document.getElementById("memoryImage");
const memoryText = document.getElementById("memoryText");
const photoCard = document.querySelector(".photoCard");

// ------------------------------
// Open Surprise
// ------------------------------

giftButton.addEventListener("click", () => {

    music.play().catch(()=>{});

    giftButton.disabled = true;

    overlay.classList.add("show");
    
    clearInterval(shootingStarInterval);

    const lines = [
        "Every Year...",
        "One Day Becomes Special...",
        "Today Is Yours 🧿🩷"
    ];

    let current = 0;

    function nextLine(){

        introText.classList.remove("show");

        setTimeout(()=>{

            introText.innerHTML = lines[current];
            introText.classList.add("show");

            current++;

            if(current < lines.length){

                setTimeout(nextLine,2200);

            }else{

                setTimeout(()=>{

                    introText.classList.remove("show");

                    setTimeout(()=>{

                        introText.style.display="none";

                        giftBox.classList.remove("hidden");
                        giftBox.style.display="block";

                    },500);

                },2200);

            }

        },400);

    }

    nextLine();

});
// ===============================
// Typewriter Function
// ===============================

function typeWriter(text, element, speed = 40){

    element.innerHTML = "";

    let i = 0;

    const typing = setInterval(() => {

        element.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

        }

    }, speed);

}

// ------------------------------
// Gift Open
// ------------------------------

giftBox.onclick = () => {

    giftBox.classList.add("open");

    createConfetti();
    createSparkles();

    setTimeout(()=>{

        giftBox.style.display="none";

        memorySection.classList.remove("hidden");
        memorySection.classList.add("show");

        const photos = [
            "images/baby1.jpg",
            "images/baby2.jpg",
            "images/current.jpg"
        ];

        const captions = [

            "A Little Princess Who Made The World Brighter.. 🤍",

            "Growing Up Beautifully Every Year.. ✨",

            "Today Is Your B'day. Happiest Birthday Madhroo 🐣❣️"

        ];

        let index = 0;

        function showPhoto(){

            memoryImage.classList.remove("show");
            memoryText.classList.remove("show");

            setTimeout(()=>{

                memoryImage.src = photos[index];
                typeWriter(captions[index], memoryText);

                memoryImage.classList.add("show");
                memoryText.classList.add("show");

                index++;

                if(index < photos.length){

                    setTimeout(showPhoto,4000);

                }else{

                    setTimeout(showFinalMessage,4000);

                }

            },500);

        }

        showPhoto();

    },900);

};

// ------------------------------
// Final Message
// ------------------------------

function showFinalMessage(){

    memoryImage.style.display = "none";
    photoCard.style.display = "none";

    memoryText.classList.remove("show");

    setTimeout(()=>{

        memoryText.innerHTML = `

<h2> Happy B'dayy Nikkiyee 🦋🤍</h2>

<br>

May Every Dream Come True,
Every Smile Stay Forever,
And May Your Life Always Be Filled With Happiness.

<br><br>

❤️ Stay Happy Always ❤️

<br><br>

<p style="
font-size:28px;
font-weight:600;
color:#ffd6e7;
">
🌸 — Ekm
</p>

<small style="
display:block;
margin-top:20px;
letter-spacing:2px;
opacity:.75;
">
Made Especially For Nikkiyee 💗
</small>

`;

        memoryText.classList.add("show");

    },500);

}
// ===============================
// STARS
// ===============================

for(let i=0;i<120;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*3+"s";
    star.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(star);

}

// ===============================
// SHOOTING STARS
// ===============================

function createShootingStar(){

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.top=(Math.random()*35)+"vh";

    star.style.left="105vw";

    document.body.appendChild(star);

    setTimeout(()=>{
        star.remove();
    },2200);

}

const shootingStarInterval = setInterval(createShootingStar,2200);

// ===============================
// CONFETTI
// ===============================

function createConfetti(){

    const colors=[
        "#FFD700",
        "#FF4D6D",
        "#8A5CFF",
        "#4FC3F7",
        "#7CFF6B",
        "#FFFFFF",
        "#FFA500"
    ];

    for(let i=0;i<180;i++){

        const c=document.createElement("div");

        c.className="confetti";

        c.style.left="50vw";
        c.style.top="55vh";

        c.style.background=
        colors[Math.floor(Math.random()*colors.length)];

        c.style.setProperty(
            "--x",
            (Math.random()-0.5)*900
        );

        c.style.setProperty(
            "--y",
            (Math.random()-0.5)*700
        );

        document.body.appendChild(c);

        setTimeout(()=>{
            c.remove();
        },2200);

    }

}

// ===============================
// SPARKLES
// ===============================

function createSparkles(){

    for(let i=0;i<20;i++){

        const spark=document.createElement("div");

        spark.style.position="fixed";
        spark.style.width="5px";
        spark.style.height="5px";
        spark.style.borderRadius="50%";
        spark.style.background="#fff";
        spark.style.boxShadow="0 0 12px #fff";
        spark.style.pointerEvents="none";
        spark.style.zIndex="99999";

        const angle=Math.random()*Math.PI*2;
        const radius=20+Math.random()*60;

        const x=Math.cos(angle)*radius;
        const y=Math.sin(angle)*radius;

        spark.style.left=`calc(50vw + ${x}px)`;
        spark.style.top=`calc(68vh + ${y}px)`;

        document.body.appendChild(spark);

        spark.animate(
        [
            {
                transform:"scale(0.5)",
                opacity:1
            },
            {
                transform:`translate(${x}px,${y-40}px) scale(0)`,
                opacity:0
            }
        ],
        {
            duration:1200,
            easing:"ease-out"
        });

        setTimeout(()=>{
            spark.remove();
        },1200);

    }

}

// ===============================
// FLOATING HEARTS
// ===============================

function createHeart(){

    const icons=[
        "🤍",
        "🦋",
        "✨",
        "🌸"
    ];

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=
    icons[Math.floor(Math.random()*icons.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=
    (20+Math.random()*18)+"px";

    heart.style.animationDuration=
    (7+Math.random()*3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

}

setInterval(createHeart,600);

// ===============================
// STOP MUSIC
// ===============================

setTimeout(()=>{

    let fade = setInterval(()=>{

        if(music.volume > 0.05){

            music.volume -= 0.05;

        }else{

            clearInterval(fade);

            music.pause();

            music.currentTime = 0;

            music.volume = 1;

        }

    },250);

},45000);

console.log("V3 Final Loaded ❤️");