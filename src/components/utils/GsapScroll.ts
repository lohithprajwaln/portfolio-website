import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function setCharTimeline() {
  ScrollTrigger.getById("char-tl1")?.kill();
  ScrollTrigger.getById("char-tl2")?.kill();
  ScrollTrigger.getById("char-tl3")?.kill();
  ScrollTrigger.getById("char-tm2")?.kill();

  gsap.set(".profile-img-1", { opacity: 1, scale: 1 });
  gsap.set(".profile-img-2", { opacity: 0, scale: 0.94 });
  gsap.set(".profile-img-3", { opacity: 0, scale: 0.94 });

  if (window.innerWidth > 1024) {
    const tl1 = gsap.timeline({
      scrollTrigger: {
        id: "char-tl1",
        trigger: ".landing-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl1
      .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
      .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
      .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
      .fromTo(".about-me", { y: "-50%" }, { y: "0%" }, 0)
      .to(".profile-img-1", { opacity: 0, scale: 0.94, duration: 0.6 }, 0.3)
      .to(".profile-img-2", { opacity: 1, scale: 1, duration: 0.6 }, 0.35);

    const tl2 = gsap.timeline({
      scrollTrigger: {
        id: "char-tl2",
        trigger: ".about-section",
        start: "center 55%",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl2
      .to(".about-section", { y: "30%", duration: 6 }, 0)
      .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
      .fromTo(
        ".character-model",
        { pointerEvents: "inherit" },
        { pointerEvents: "none", x: "-10%", delay: 2, duration: 5 },
        0
      )
      .to(
        ".profile-img-2",
        { opacity: 0, scale: 0.94, delay: 2.5, duration: 2 },
        0
      )
      .to(
        ".profile-img-3",
        { opacity: 1, scale: 1, delay: 3, duration: 2.5 },
        0
      )
      .fromTo(
        ".what-box-in",
        { display: "none" },
        { display: "flex", duration: 0.1, delay: 5 },
        0
      )
      .fromTo(
        ".character-rim",
        { opacity: 1, scaleX: 1.2 },
        { opacity: 0.35, scale: 0.9, duration: 5, delay: 2 },
        0.3
      );

    const tl3 = gsap.timeline({
      scrollTrigger: {
        id: "char-tl3",
        trigger: ".whatIDO",
        start: "top top",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    tl3
      .fromTo(
        ".character-model",
        { y: "0%" },
        { y: "-100%", duration: 4, ease: "none", delay: 1 },
        0
      )
      .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0);
  } else {
    const tM2 = gsap.timeline({
      scrollTrigger: {
        id: "char-tm2",
        trigger: ".what-box-in",
        start: "top 85%",
        end: "bottom top",
      },
    });
    tM2.to(".what-box-in", { display: "flex", duration: 0.1, delay: 0 }, 0);
  }
}

export function setAllTimeline() {
  ScrollTrigger.getById("career-tl")?.kill();

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      id: "career-tl",
      trigger: ".career-section",
      start: "top 30%",
      end: "100% center",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%" },
      { maxHeight: "100%", duration: 0.5 },
      0
    )
    .fromTo(
      ".career-timeline",
      { opacity: 0 },
      { opacity: 1, duration: 0.1 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-dot",
      { animationIterationCount: "infinite" },
      {
        animationIterationCount: "1",
        delay: 0.3,
        duration: 0.1,
      },
      0
    );

  if (window.innerWidth > 1024) {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: "20%", duration: 0.5, delay: 0.2 },
      0
    );
  } else {
    careerTimeline.fromTo(
      ".career-section",
      { y: 0 },
      { y: 0, duration: 0.5, delay: 0.2 },
      0
    );
  }
  ScrollTrigger.refresh();
}
