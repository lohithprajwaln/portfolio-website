import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let hover = false;
    const cursor = cursorRef.current!;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const setX = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power2.out" });
    const setY = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power2.out" });

    let rafId = 0;
    let isLooping = false;
    function loop() {
      if (!hover) {
        const delay = 6;
        const dx = mousePos.x - cursorPos.x;
        const dy = mousePos.y - cursorPos.y;
        cursorPos.x += dx / delay;
        cursorPos.y += dy / delay;
        setX(cursorPos.x);
        setY(cursorPos.y);
        if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
          cursorPos.x = mousePos.x;
          cursorPos.y = mousePos.y;
          setX(cursorPos.x);
          setY(cursorPos.y);
          isLooping = false;
          rafId = 0;
          return;
        }
      } else {
        isLooping = false;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(loop);
    }

    const startLoop = () => {
      if (!isLooping && !hover) {
        isLooping = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      startLoop();
    };
    document.addEventListener("mousemove", onMouseMove);

    const items = document.querySelectorAll("[data-cursor]");
    const handlers: Array<{
      el: HTMLElement;
      over: (e: MouseEvent) => void;
      out: () => void;
    }> = [];

    items.forEach((item) => {
      const element = item as HTMLElement;
      const over = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();

        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          setX(rect.left);
          setY(rect.top);
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      const out = () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      };
      element.addEventListener("mouseover", over);
      element.addEventListener("mouseout", out);
      handlers.push({ el: element, over, out });
    });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      handlers.forEach(({ el, over, out }) => {
        el.removeEventListener("mouseover", over);
        el.removeEventListener("mouseout", out);
      });
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
