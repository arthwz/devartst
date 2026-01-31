gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)

ScrollSmoother.create({
    smooth: 1.5,
    effects: true
})

function animarPagina(){

gsap.from(".hero", {
    opacity: 0,
    duration: 1
})

gsap.to("picture:nth-child(2)", {
    y: 60,
    duration: 1,
})

gsap.to("picture:nth-child(1)", {
    y: -60,
    duration: 1,
})

gsap.from(".card", {
    opacity: 0,
    duration: 1,
    filter: "blur(10px)",
    stagger: .3,
    scrollTrigger: {
        trigger: ".cards",
        start: "0% 80%",
        end: "100% 70%",
        scrub: true
    }
})

gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    stagger: .1,
    filter: "blur(10px)",
    scrollTrigger: {
        trigger: ".secaoObrigado ul",
        start: "0% 80%",
        end: "100% 50%",
        scrub: true
    }
})

gsap.from("footer", {
    y: -200,
    immediateRender: false,
    scrollTrigger: {
        trigger: "footer",
        scrub: true,
        invalidateOnRefresh: true,
        end: "100% 100%"
    }
})

const grupoTextoSplit = document.querySelectorAll(".textoSplit");

grupoTextoSplit.forEach(textoUnicoSplit => {
    const split = SplitText.create(textoUnicoSplit, {
        type: "lines, words, chars",
        mask: "lines"
    });

    gsap.from(split.chars, {
        y: 40,
        duration: .3,
        opacity: 0,
        stagger: .03,
        scrollTrigger: {
            trigger: textoUnicoSplit,
        }
    });
})
}

const tl = gsap.timeline({
    onComplete() {
        animarPagina();
        gsap.to("#preloader", {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {
                document.querySelector("#preloader").style.display = "none";
            }
        })
    }
});

tl.to("#preloader path", {
    strokeDashoffset: 0,
    duration: 0.5,
})

tl.to("#preloader path", {
    strokeDashoffset: 0,
    fill: "rgb(168, 19, 19)",
    duration: 2
})
