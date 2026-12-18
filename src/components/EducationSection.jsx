import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { useReducedMotion } from "framer-motion";
import { education } from "../data/education.js";
import EducationCard from "../cards/EducationCard";
import { SectionHeading } from "./Reveal";

export const EducationSection = () => {
  const reduce = useReducedMotion();

  return (
    <section id="education" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title="Education"
          description="Where I am learning."
        />

        <VerticalTimeline lineColor="var(--border)" animate={!reduce}>
          {education.map((item) => (
            <EducationCard
              key={`${item.school}-${item.location}`}
              education={item}
            />
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};
