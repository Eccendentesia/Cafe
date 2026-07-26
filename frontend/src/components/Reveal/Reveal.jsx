import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Reveal = ({
  children,
  className = "",
  delay = 0,
  as: As = "div",
}) => {
  const ref = useRef();

  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      {
        y: 80,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: delay / 1000,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  });

  return (
    <As ref={ref} className={className}>
      {children}
    </As>
  );
};

export const SplitReveal = ({ text, className = "" }) => {
  const ref = useRef();

  useGSAP(() => {
    const chars = ref.current.querySelectorAll(".split-char");

    gsap.from(chars, {
      yPercent: 120,
      stagger: 0.04,
      duration: 0.9,
      ease: "power4.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
      },
    });
  });

  return (
    <span ref={ref} className={className}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            overflow: "hidden",
          }}
        >
          <span
            className="split-char"
            style={{ display: "inline-block" }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </span>
  );
};

export const Eyebrow = ({ children, num, className = "" }) => {
  const ref = useRef();

  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      {
        x: -40,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
        },
      }
    );
  });

  return (
    <div ref={ref} className={`eyebrow ${className}`}>
      {num && <span className="text-copper">{num}</span>}
      <span className="eyebrow-rule" />
      <span>{children}</span>
    </div>
  );
};