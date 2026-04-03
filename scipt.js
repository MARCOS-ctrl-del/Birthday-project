function goNext() {
    window.location.href = "page2.html";
}

function nextPage() {
    window.location.href = "page3.html";
}

function playMusic() {
    document.getElementById("song").play();
}

function showMsg() {
    document.getElementById("msg").style.display = "block";
}

/* CONFETTI */
const canvas = document.getElementById("confetti");

if (canvas) {
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let pieces = [];

    for (let i = 0; i < 100; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 10,
            speed: Math.random() * 3 + 2
        });
    }

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            ctx.fillStyle = "white";
            ctx.fillRect(p.x, p.y, p.size, p.size);

            p.y += p.speed;
            if (p.y > canvas.height) p.y = 0;
        });

        requestAnimationFrame(update);
    }

    update();
}