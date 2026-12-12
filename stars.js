const STAR_POINTS =
    "12,2 14.4,9.1 21.9,9.2 15.9,13.7 18.1,20.8 12,16.5 5.9,20.8 8.1,13.7 2.1,9.2 9.6,9.1";

function spawnStars(x, y) {
    const count = 4 + Math.floor(Math.random() * 2); // 4 or 5

    for (let i = 0; i < count; i++) {
        const size = 12 + Math.random() * 28; // 12px to 40px
        const angle = Math.random() * Math.PI * 2;
        const dist = 20 + Math.random() * 45;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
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
                duration: 1400 + Math.random() * 600, // 1.4s to 2s
                easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                fill: "forwards"
            }
        );
        anim.onfinish = () => svg.remove();
    }
}

document.addEventListener("click", (e) => spawnStars(e.clientX, e.clientY));