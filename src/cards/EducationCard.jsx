import { VerticalTimelineElement } from "react-vertical-timeline-component";
import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "framer-motion";
import { cardClass, tiltProps, timelineElementProps } from "./timelineProps";

const EducationCard = ({ education }) => {
  const reduce = useReducedMotion();

  return (
    <VerticalTimelineElement
      {...timelineElementProps}
      date={education.date}
      icon={
        <img
          src={education.img}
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
                {education.school}
              </h3>
              <p className="!mt-0.5 !text-sm !font-normal text-muted-foreground">
                {education.location}
              </p>
            </div>

            <p className="!m-0 !text-base !font-normal leading-relaxed text-muted-foreground">
              {education.desc}
            </p>
          </div>
        </article>
      </Tilt>
    </VerticalTimelineElement>
  );
};

export default EducationCard;
