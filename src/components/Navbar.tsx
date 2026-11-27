import { useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

export const smoother = {
  paused(isPaused: boolean) {
    document.body.style.overflow = isPaused ? "hidden" : "";
    document.body.style.overflowY = isPaused ? "hidden" : "auto";
  },
  scrollTop(pos: number) {
    window.scrollTo({ top: pos });
  },
  scrollTo(selector: string | null) {
    if (!selector) return;
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  },
};

const Navbar = () => {
  useLayoutEffect(() => {
    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    const linkHandlers: Array<{
      el: HTMLAnchorElement;
      fn: (e: Event) => void;
    }> = [];
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const fn = (e: Event) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const target = e.currentTarget as HTMLAnchorElement;
          const section = target.getAttribute("data-href");
          smoother.scrollTo(section);
        }
      };
      element.addEventListener("click", fn);
      linkHandlers.push({ el: element, fn });
    });

    const onResize = () => {
      ScrollTrigger.refresh(true);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      linkHandlers.forEach(({ el, fn }) => {
        el.removeEventListener("click", fn);
      });
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="#landingDiv" className="navbar-title" data-cursor="disable">
          LN
        </a>
        <a
          href="mailto:prajwallohithn@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          prajwallohithn@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
