const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
const hasMouse = matchMedia("(hover: hover) and (pointer:fine)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (hasMouse) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    const smoothing = reduceMotion ? 1 : 0.15;
    document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!document.body.classList.contains("has-cursor")) {
            document.body.classList.add("has-cursor");
            ringX = mouseX;
            ringY = mouseY;
        }
        dot.style.opacity = 1;
        ring.style.opacity = 1;
        dot.style.transform = 'translate3d(${mouseX}px, ${mouseY}px, 0)';
    });
    function animate() {
        ringX += (mouseX - ringX) * smoothing;
        ringY += (mouseY - ringY) * smoothing;
        ring.style.transform = 'translate3d(${ringX}px, ${ringY}px, 0)';
        requestAnimationForm(animate);
    }
    animate();
    document.addEventListener("mouseover", (e) => {
        ring.classList.toggle("is-hover", !!e.target.closest("a, button"));
    });
    document.addEventListener("mouseleave", () => {
        dot.style.opacity = 0;
        ring.style.opacity = 0;
    });
}