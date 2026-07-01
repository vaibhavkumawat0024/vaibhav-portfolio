import React, { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { certifications } from "../constants";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const CertificationCard = ({ index, title, issuer, description, badgeColor }) => {
  const cardRef = React.useRef(null);

  useEffect(() => {
    const el = cardRef.current;

    // ScrollTrigger animation
    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "top center",
          scrub: true,
          markers: false,
        },
      }
    );
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-black-200 p-10 rounded-3xl xs:w-[320px] w-full flex flex-col justify-between"
    >
      <div>
        <span className={`text-[13px] font-semibold tracking-wider ${badgeColor}`}>
          ● Verified Credential
        </span>
        <h4 className="text-white font-bold text-[20px] mt-4 leading-[26px]">
          {title}
        </h4>
        <p className="mt-2 text-secondary text-[14px] leading-[22px]">
          {description}
        </p>
      </div>

      <div className="mt-7 flex flex-col">
        <div className="h-[1px] w-full bg-secondary/20 mb-4" />
        <p className="text-white-100 font-semibold text-[15px]">
          {issuer}
        </p>
      </div>
    </div>
  );
};

const Feedbacks = () => {
  return (
    <div className={`mt-12 bg-black-100 rounded-[20px]`}>
      <div className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[260px]`}>
        <div>
          <p className={styles.sectionSubText}>My accomplishments</p>
          <h2 className={styles.sectionHeadText}>Certifications.</h2>
        </div>
      </div>
      <div
        className={`-mt-20 pb-14 ${styles.paddingX} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center`}
      >
        {certifications.map((certification, index) => (
          <CertificationCard key={`certification-${index}`} index={index} {...certification} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
