import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const projects = [
  {
    title: "THE RED FLOOR — Coastal Homestay",
    category: "Hospitality & Booking Web App",
    link: "https://lohithprajwaln.github.io/the-redfloor/",
    image: `${BASE}images/the-red-floor.jpg`,
    description:
      "Responsive homestay booking and coastal guide website in Kundapura, Karnataka (0.5 km from Kodi Beach) featuring room booking, gallery, and local landmarks.",
  },
  {
    title: "LAKSHMI HANDICRAFTS MYSORE",
    category: "E-Commerce & Heritage Showcase",
    link: "https://lohithprajwaln.github.io/LAKSHMI%20HANDICRAFTS/",
    image: `${BASE}images/lakshmi-handicrafts.jpg`,
    description:
      "Business showcase and catalog platform for Lakshmi Handicrafts in Metagalli, Mysore, highlighting traditional craftsmanship, gallery, and direct inquiry actions.",
  },
  {
    title: "MRIT L & F — Campus Lost & Found",
    category: "Full Stack Campus Utility",
    link: "https://lohithprajwaln.github.io/MRIT-lost-and-found/",
    image: `${BASE}images/mrit-lost-and-found.jpg`,
    description:
      "Live campus lost-and-found registry with search, category filters (Electronics, IDs/Cards, Accessories), sign-in flows, and Supabase real-time sync.",
  },
  {
    title: "IVORY — Multicuisine Fine Dining",
    category: "Restaurant Web Experience",
    link: "https://lohithprajwaln.github.io/IVORY-RESTURANT/",
    image: `${BASE}images/ivory-restaurant.jpg`,
    description:
      "Fine-dining restaurant website for Ivory in Vijay Nagar, Mysuru, featuring menu exploration, ambience highlights, reviews, and table reservation actions.",
  },
];

const Work = () => {
  useGSAP(() => {
    function getTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const container = document.querySelector(".work-container");
      if (!box.length || !container || !box[0].parentElement) return 0;
      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentStyles = window.getComputedStyle(box[0].parentElement);
      const gap = parseFloat(parentStyles.columnGap || parentStyles.gap) || 0;
      const parentWidth = box[0].parentElement.getBoundingClientRect().width;
      const padding =
        parseInt(window.getComputedStyle(box[0]).padding, 10) / 2 || 0;
      return Math.max(
        0,
        rect.width * box.length +
          gap * Math.max(0, box.length - 1) -
          (rectLeft + parentWidth) +
          padding
      );
    }

    const mm = gsap.matchMedia();
    mm.add("(min-width: 769px)", () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      return () => {
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="disable"
                      >
                        {project.title}
                      </a>
                    </h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-desc">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-live-link"
                  data-cursor="disable"
                >
                  Visit Live Site ↗
                </a>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
