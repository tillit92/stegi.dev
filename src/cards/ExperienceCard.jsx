import { VerticalTimelineElement } from "react-vertical-timeline-component";
import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "framer-motion";
import { cardClass, tiltProps, timelineElementProps } from "./timelineProps";

const ExperienceCard = ({ experience }) => {
  const reduce = useReducedMotion();

  return (
    <VerticalTimelineElement
      {...timelineElementProps}
      date={experience.date}
      icon={
        <img
          src={experience.img}
          alt=""
          width={60}
          height={60}
          loading="lazy"
          className="size-full rounded-full object-cover"
        />
      }
    >
      <Tilt {...tiltProps} tiltEnable={!reduce}>
        <article className={cardClass}>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {experience.role}
              </h3>
              <p className="!mt-0.5 !text-sm !font-normal text-muted-foreground">
                {experience.company}
              </p>
            </div>

            <p className="!m-0 !text-base !font-normal leading-relaxed text-muted-foreground">
              {experience.desc}
            </p>

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Skills used">
              {experience.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Tilt>
    </VerticalTimelineElement>
  );
};

export default ExperienceCard;
