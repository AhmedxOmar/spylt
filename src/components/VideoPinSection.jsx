import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const VideoPinSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  useGSAP(() => {
    // Desktop: Circle clip path animation
    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "-15% top",
          end: "200% top",
          scrub: 1.5,
          pin: true,
        },
      });

      tl.to(".video-box", {
        clipPath: "circle(100% at 50% 50%)",
        ease: "power1.inOut",
      });
    }

    // Mobile: Pin section with parallax effect
    if (isMobile) {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
        },
      });
    }
  });

  return (
    <section className="vd-pin-section md:overflow-hidden overflow-visible md:h-[110vh] h-dvh md:!-translate-y-[15%] md:mt-0 mt-0">
      <div
        style={{
          clipPath: isMobile ? "none" : "circle(6% at 50% 50%)",
        }}
        className="video-box size-full"
      >
        <video
          src="/videos/pin-video.mp4"
          playsInline
          muted
          loop
          autoPlay
          className="w-full h-full object-cover"
        />

        {/* Desktop: Circular UI with spinning text */}
        {!isMobile && (
          <div className="abs-center md:scale-100 scale-200">
            <img src="/images/circle-text.svg" alt="" className="spin-circle" />
            <div className="play-btn">
              <img
                src="/images/play.svg"
                alt=""
                className="size-[3vw] ml-[.5vw]"
              />
            </div>
          </div>
        )}

        {/* Mobile: Simple centered play button */}
        {isMobile && (
          <div className="abs-center pointer-events-none">
            <img
              src="/images/circle-text.svg"
              alt=""
              className="spin-circle absolute scale-150"
            />
            <div className="size-16 flex justify-center items-center bg-white/20 backdrop-blur-xl rounded-full">
              <img src="/images/play.svg" alt="Play" className="size-8 ml-1" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default VideoPinSection;
