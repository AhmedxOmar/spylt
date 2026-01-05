import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import { useMediaQuery } from "react-responsive";

const Hero = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    const titleSplit = SplitText.create(".hero-title", {
      type: "chars",
    });

    const tl = gsap.timeline({
      delay: 0.7,
    });

    tl.to(".hero-content", {
      opacity: 1,
      y: 0,
      ease: "power1.inOut",
    })
      .to(
        ".hero-text-scroll",
        {
          duration: 1,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "circ.out",
        },
        "-=0.5"
      )
      .from(
        titleSplit.chars,
        {
          yPercent: 200,
          stagger: 0.02,
          ease: "power2.out",
        },
        "-=0.9"
      );

    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-container",
        start: "5% top",
        end: "bottom 5%",
        scrub: 1,
      },
    });

    heroTl.to(".hero-container", {
      rotate: 8,
      scale: 0.8,
      yPercent: 35,
      ease: "power1.in",
    });
  });
  return (
    <section className="bg-main-bg overflow-hidden">
      <div className="hero-container">
        <div className="hero-content opacity-0">
          <div className="">
            <h1 className="hero-title md:text-[auto] sm:text-[8vw] xs:text-[12vw]">
              Freaking Delicious
            </h1>
          </div>
          <div
            style={{
              clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
            }}
            className="hero-text-scroll"
          >
            <div className="hero-subtitle p-4 xs:p-0 ">
              <h1 className="xs:text-[12vw] md:text-[8.5rem] sm:text-[5rem]">
                Protein + Caffine
              </h1>
            </div>
          </div>
          <h2>
            Live life to the fullest  with SPYLT: Shatter boredom and embrace
            your inner kid with every deliciously smooth chug.
          </h2>

          <div className="hero-button cursor-pointer">
            <p>Chug a spylt</p>
          </div>
        </div>
        {isMobile ? (
          <>
            <img
              className="absolute bottom-0 justify-self-center w-[90%]"
              src="images/hero-img.png"
            />
            <img
              className="absolute top-0 justify-self-center w-[100%] -z-1 scale-200"
              src="images/hero-bg.png"
            />
          </>
        ) : (
          <video
            src="/videos/hero-bg.mp4"
            autoPlay
            playsInline
            muted
            className="absolute bottom-0 left-1/2 -translate-x-1/2 object-auto scale-200 md:scale-220"
          />
        )}
      </div>
    </section>
  );
};

export default Hero;
