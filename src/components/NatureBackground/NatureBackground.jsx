import { memo, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./NatureBackground.css";

gsap.registerPlugin(ScrollTrigger);

export const NATURE_SCENES = [
  {
    id: "everest",
    title: "Himalayan Peaks",
    image: "/scenes/scene-1-everest.jpg",
    alt: "Snow-covered Everest Himalayan mountain peaks with moving clouds",
    tint: "linear-gradient(180deg, rgba(6, 12, 22, 0.26) 0%, rgba(6, 12, 22, 0.14) 45%, rgba(6, 12, 22, 0.36) 100%)",
    atmosphere: "everest",
  },
  {
    id: "beach",
    title: "Coastal Horizon",
    image: "https://images.unsplash.com/photo-1525018216262-0045329f898a?auto=format&fit=crop&w=1920&q=85",
    alt: "Wide natural sunset beach landscape with glowing sky, ocean, and shoreline",
    tint: "linear-gradient(180deg, rgba(6, 14, 24, 0.24) 0%, rgba(6, 14, 24, 0.14) 50%, rgba(6, 14, 24, 0.32) 100%)",
    atmosphere: "ocean",
  },
  {
    id: "sunset",
    title: "Golden Dusk",
    image: "/scenes/scene-3-sunset.jpg",
    alt: "Realistic sunset sky with orange, pink, and golden clouds",
    tint: "linear-gradient(180deg, rgba(16, 10, 20, 0.24) 0%, rgba(16, 10, 20, 0.14) 50%, rgba(16, 10, 20, 0.32) 100%)",
    atmosphere: "sunset",
  },
  {
    id: "mountain-forest",
    title: "Alpine Pines",
    image: "/scenes/scene-4-mountain-forest.jpg",
    alt: "Mountain range with pine trees and natural fog",
    tint: "linear-gradient(180deg, rgba(7, 14, 16, 0.26) 0%, rgba(7, 14, 16, 0.16) 50%, rgba(7, 14, 16, 0.34) 100%)",
    atmosphere: "fog",
  },
  {
    id: "sunset-mountains",
    title: "Twilight Ridge",
    image: "/scenes/scene-5-sunset-mountains.jpg",
    alt: "Mountain silhouettes against warm orange and purple sunset sky",
    tint: "linear-gradient(180deg, rgba(14, 10, 22, 0.24) 0%, rgba(14, 10, 22, 0.14) 50%, rgba(14, 10, 22, 0.34) 100%)",
    atmosphere: "sunset-mountains",
  },
  {
    id: "forest-sunset",
    title: "Sunlit Woodland",
    image: "/scenes/scene-6-forest-sunset.jpg",
    alt: "Forest photography with golden light passing through trees and mist",
    tint: "linear-gradient(180deg, rgba(10, 14, 10, 0.24) 0%, rgba(10, 14, 10, 0.14) 50%, rgba(10, 14, 10, 0.34) 100%)",
    atmosphere: "forest-rays",
  },
  {
    id: "desert-oasis",
    title: "Oasis Sanctuary",
    image: "/scenes/scene-7-desert-oasis.jpg",
    alt: "Desert sand dunes with natural oasis water reflections",
    tint: "linear-gradient(180deg, rgba(14, 10, 8, 0.24) 0%, rgba(14, 10, 8, 0.14) 50%, rgba(14, 10, 8, 0.36) 100%)",
    atmosphere: "oasis",
  },
];

// Lightweight particle positions generated deterministically (no runtime layout thrash)
const FOREST_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 19) % 84)}%`,
  top: `${15 + ((i * 23) % 70)}%`,
  size: `${2 + (i % 3)}px`,
  delay: `${(i * 0.65).toFixed(2)}s`,
  duration: `${8 + (i % 5) * 2}s`,
}));

function NatureBackground() {
  const [activeScene, setActiveScene] = useState(0);
  // Lazy-load scenes: start with scene 0 (Everest) & preload scene 1 (Beach)
  const [loadedIndices, setLoadedIndices] = useState(() => new Set([0, 1]));
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);
  const bgContainerRef = useRef(null);

  useEffect(() => {
    const checkPerfMode = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const smallScreen = window.innerWidth <= 768;
      setIsMobileOrReduced(reduced || smallScreen);
    };
    checkPerfMode();
    window.addEventListener("resize", checkPerfMode, { passive: true });
    return () => window.removeEventListener("resize", checkPerfMode);
  }, []);

  // Preload active scene and adjacent scenes lazily as user scrolls
  // Also sync background-aware color system attribute on <html>
  useEffect(() => {
    const sceneId = NATURE_SCENES[activeScene]?.id || "everest";
    document.documentElement.setAttribute("data-scene", sceneId);

    setLoadedIndices((prev) => {
      const next = new Set(prev);
      next.add(activeScene);
      if (activeScene + 1 < NATURE_SCENES.length) next.add(activeScene + 1);
      if (activeScene - 1 >= 0) next.add(activeScene - 1);
      return next.size === prev.size ? prev : next;
    });
  }, [activeScene]);

  // Connect each portfolio section to its corresponding nature scene via GSAP ScrollTrigger
  useEffect(() => {
    const triggers = [];

    const timer = setTimeout(() => {
      const sectionMap = [
        { selector: "#home", scene: 0, start: "top 60%", end: "bottom 40%" },
        { selector: "#about", scene: 1, start: "top 55%", end: "bottom 45%" },
        { selector: "#skills", scene: 2, start: "top 65%", end: "32% 45%" },
        { selector: "#skills", scene: 3, start: "32% 45%", end: "bottom 45%" },
        { selector: "#projects", scene: 4, start: "top 55%", end: "bottom 45%" },
        { selector: "#experience", scene: 5, start: "top 55%", end: "bottom 52%" },
        { selector: "#contact", scene: 6, start: "top 48%", end: "bottom bottom" },
      ];

      sectionMap.forEach(({ selector, scene, start, end }) => {
        const el = document.querySelector(selector);
        if (!el) return;

        const st = ScrollTrigger.create({
          trigger: el,
          start,
          end,
          onEnter: () => setActiveScene(scene),
          onEnterBack: () => setActiveScene(scene),
        });
        triggers.push(st);
      });

      // Subtle GPU parallax across the active background layer on scroll
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && bgContainerRef.current) {
        const parallaxTween = gsap.to(bgContainerRef.current, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });
        if (parallaxTween.scrollTrigger) {
          triggers.push(parallaxTween.scrollTrigger);
        }
      }

      ScrollTrigger.refresh();
    }, 150);

    return () => {
      clearTimeout(timer);
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="nature-bg-root" aria-hidden="true">
      <div className="nature-bg-parallax" ref={bgContainerRef}>
        {NATURE_SCENES.map((scene, index) => {
          const isActive = activeScene === index;
          const shouldLoad = loadedIndices.has(index);

          return (
            <div
              key={scene.id}
              className={`nature-scene-layer ${isActive ? "is-active" : ""}`}
              data-scene={scene.id}
            >
              {shouldLoad && (
                <img
                  src={scene.image}
                  alt=""
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding={index === 0 ? "sync" : "async"}
                  className={`nature-scene-img ${
                    isActive && !isMobileOrReduced ? "is-zooming" : ""
                  }`}
                />
              )}

              {/* Atmospheric Environmental Overlays (Desktop / Non-reduced motion) */}
              {!isMobileOrReduced && isActive && (
                <>
                  {(scene.atmosphere === "everest" ||
                    scene.atmosphere === "ocean" ||
                    scene.atmosphere === "sunset") && (
                    <div className="nature-clouds-layer" />
                  )}

                  {(scene.atmosphere === "everest" ||
                    scene.atmosphere === "fog" ||
                    scene.atmosphere === "forest-rays") && (
                    <div className="nature-fog-layer" />
                  )}

                  {(scene.atmosphere === "ocean" ||
                    scene.atmosphere === "oasis") && (
                    <div className="nature-water-shimmer" />
                  )}

                  {(scene.atmosphere === "sunset" ||
                    scene.atmosphere === "sunset-mountains" ||
                    scene.atmosphere === "forest-rays") && (
                    <div className="nature-light-rays" />
                  )}

                  {scene.atmosphere === "oasis" && (
                    <div className="nature-heat-haze" />
                  )}

                  {scene.atmosphere === "forest-rays" && (
                    <div className="nature-particles-layer">
                      {FOREST_PARTICLES.map((p) => (
                        <span
                          key={p.id}
                          className="nature-particle"
                          style={{
                            left: p.left,
                            top: p.top,
                            width: p.size,
                            height: p.size,
                            animationDelay: p.delay,
                            animationDuration: p.duration,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Cinematic Dark Readability Gradient Overlay */}
              <div
                className="nature-scene-scrim"
                style={{ background: scene.tint }}
              />
            </div>
          );
        })}
      </div>

      {/* Global subtle vignette for cinematic framing */}
      <div className="nature-global-vignette" />
    </div>
  );
}

export default memo(NatureBackground);
