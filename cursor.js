const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hasMouse) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;
    let last = performance.now();

    const dotEase = reduceMotion ? 1 : 0.35;
    const ringEase = reduceMotion ? 1 : 0.2;

    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!document.body.classList.contains("has-cursor")) {
            document.body.classList.add("has-cursor");
            dotX = ringX = mouseX;
            dotY = ringY = mouseY;
        }

        dot.style.opacity = 1;
        ring.style.opacity = 1;
    });

    function animate(now) {
        const frames = Math.min((now - last) / 16.67, 4);
        last = now;
        const dotK = 1 - Math.pow(1 - dotEase, frames);
        const ringK = 1 - Math.pow(1 - ringEase, frames);

        dotX += (mouseX - dotX) * dotK;
        dotY += (mouseY - dotY) * dotK;
        ringX += (mouseX - ringX) * ringK;
        ringY += (mouseY - ringY) * ringK;

        dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    document.addEventListener("mouseover", (e) => {
        ring.classList.toggle("is-hover", !!e.target.closest("a, button"));
    });

    document.addEventListener("mouseleave", () => {
        dot.style.opacity = 0;
        ring.style.opacity = 0;
    });
}
const STAR_POINTS =
    "12,2 14.4,9.1 21.9,9.2 15.9,13.7 18.1,20.8 12,16.5 5.9,20.8 8.1,13.7 2.1,9.2 9.6,9.1";

function spawnStars(x, y) {
    const count = 4 + Math.floor(Math.random() * 2); // 4 or 5

    for (let i = 0; i < count; i++) {
        const size = 10 + Math.random() * 18; // 12px to 40px
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 45;
        const dy = 60 + Math.random() * 60;                     // falls 60px to 120px
        const side = Math.random() < 0.5 ? -1 : 1;              // left or right
        const dx = side * (15 + Math.random() * 45);            // drifts 15px to 60px sideways
        const rot = (Math.random() - 0.5) * 120;

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", size);
        svg.setAttribute("height", size);
        svg.classList.add("click-star");

        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
        poly.setAttribute("points", STAR_POINTS);
        svg.appendChild(poly);
        document.body.appendChild(svg);

        const startX = x - size / 2;
        const startY = y - size / 2;
        const drift = reduceMotion ? 0 : 1;

        const anim = svg.animate(
            [
                {
                    transform: `translate(${startX}px, ${startY}px) rotate(0deg) scale(0.6)`,
                    opacity: 1
                },
                {
                    transform: `translate(${startX + dx * drift}px, ${startY + dy * drift}px) rotate(${rot * drift}deg) scale(1)`,
                    opacity: 0
                }
            ],
            {
                duration: 2200 + Math.random() * 800, // 1.4s to 2s
                easing: "cubic-bezier(0.4, 0, 0.8, 0.6)",
                fill: "forwards"
            }
        );
        anim.onfinish = () => svg.remove();
    }
}

document.addEventListener("click", (e) => spawnStars(e.clientX, e.clientY));
const introBody = document.getElementById("intro-body");
const introToggle = document.getElementById("intro-toggle");

introToggle.addEventListener("click", () => {
    console.log("toggle clicked")
    const closing = !introBody.classList.contains("closed");
    introBody.classList.toggle("closed", closing);
    introToggle.textContent = closing ? "open" : "close";
    introToggle.setAttribute("aria-expanded", String(!closing));
});