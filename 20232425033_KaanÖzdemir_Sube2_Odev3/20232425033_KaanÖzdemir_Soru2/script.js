const wrappers = document.querySelectorAll(".slider-wrapper");

wrappers.forEach(wrapper => {
    const slider = wrapper.querySelector(".slider");
    const left = wrapper.querySelector(".left");
    const right = wrapper.querySelector(".right");

    right.addEventListener("click", () => {
        slider.scrollLeft += 300;
    });

    left.addEventListener("click", () => {
        slider.scrollLeft -= 300;
    });
});