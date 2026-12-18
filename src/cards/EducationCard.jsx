import { VerticalTimelineElement } from "react-vertical-timeline-component";
import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "framer-motion";
import { cardClass, tiltProps, timelineElementProps } from "./timelineProps";

// "~ 5.5 (Swiss scale ...)" -> { value: "5.5", note: "Swiss scale ..." }
const parseGrade = (grade) => {
  if (!grade) return null;
  const value = grade.match(/\d+(\.\d+)?/)?.[0];
  const note = grade.match(/\(([^)]+)\)/)?.[1];
  return value ? { value, note } : null;
};

const EducationCard = ({ education }) => {
  const reduce = useReducedMotion();
  const grade = parseGrade(education.grade);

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
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {education.school}
                </h3>
                <p className="!mt-0.5 !text-sm !font-normal text-muted-foreground">
                  {education.location}
                </p>
              </div>
              {grade && (
                <p className="!m-0 shrink-0 text-right">
                  <span className="block text-2xl font-semibold tracking-tight text-foreground tabular-nums">
                    {grade.value}
                  </span>
                  <span className="block text-xs font-normal text-muted-foreground">
                    Current grade
                  </span>
                </p>
              )}
            </div>

            <p className="!m-0 !text-base !font-normal leading-relaxed text-muted-foreground">
              {education.desc}
            </p>

            {grade?.note && (
              <p className="!m-0 !text-xs !font-normal text-muted-foreground">
                {grade.note}
              </p>
            )}
          </div>
        </article>
      </Tilt>
    </VerticalTimelineElement>
  );
};

export default EducationCard;
