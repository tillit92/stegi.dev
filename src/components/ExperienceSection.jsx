import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { useReducedMotion } from "framer-motion";
import { experiences } from "../data/experiences.js";
import ExperienceCard from "../cards/ExperienceCard";
import { SectionHeading } from "./Reveal";

export const ExperienceSection = () => {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          title="Experience"
          description="Where I have been building."
        />

        <VerticalTimeline lineColor="var(--border)" animate={!reduce}>
          {experiences.map((experience) => (
            <ExperienceCard
              key={`${experience.role}-${experience.date}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};
