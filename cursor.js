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
    const ringEase = reduceMotion ? 1 : 0.1;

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