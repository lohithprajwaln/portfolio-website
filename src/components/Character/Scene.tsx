import { useEffect, useRef } from "react";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import { setProgress } from "../Loading";

const BASE = import.meta.env.BASE_URL;

const PROFILE_IMAGES = [
  `${BASE}images/profile-1.jpg`,
  `${BASE}images/profile-2.jpg`,
  `${BASE}images/profile-3.jpg`,
];

const Scene = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    let cancelled = false;
    const progress = setProgress((value) => {
      if (!cancelled) setLoading(value);
    });

    const preloadImages = Promise.all(
      PROFILE_IMAGES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          })
      )
    );

    preloadImages.then(() => {
      if (cancelled) return;
      setCharTimeline();
      setAllTimeline();
      progress.loaded();
    });

    const onMouseMove = (e: MouseEvent) => {
      if (
        !frameRef.current ||
        window.innerWidth <= 1024 ||
        window.scrollY > window.innerHeight * 2.5
      ) {
        return;
      }
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      frameRef.current.style.transform = `perspective(900px) rotateY(${
        nx * 6
      }deg) rotateX(${-ny * 6}deg)`;
    };

    const onResize = () => {
      if (frameRef.current && window.innerWidth <= 1024) {
        frameRef.current.style.transform = "";
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    return () => {
      cancelled = true;
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={containerRef}>
        <div className="character-rim"></div>
        <div className="profile-circle-wrap">
          <div className="profile-circle-frame" ref={frameRef}>
            <img
              src={`${BASE}images/profile-1.jpg`}
              alt="Profile"
              className="profile-img profile-img-1"
            />
            <img
              src={`${BASE}images/profile-2.jpg`}
              alt="Profile About"
              className="profile-img profile-img-2"
            />
            <img
              src={`${BASE}images/profile-3.jpg`}
              alt="Profile What I Do"
              className="profile-img profile-img-3"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scene;
