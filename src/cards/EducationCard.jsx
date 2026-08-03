import { VerticalTimelineElement } from "react-vertical-timeline-component";
import Tilt from "react-parallax-tilt";

const EducationCard = ({ education }) => {
  return (
    <VerticalTimelineElement
      date={education.date}
      icon={
        <img
          src={education.img}
          alt={education.school}
          className="w-full h-full rounded-full object-cover"
        />
      }
      contentStyle={{
        background: "transparent",
        boxShadow: "none",
        padding: 0,
      }}
      contentArrowStyle={{
        borderRight: "8px solid rgba(255,255,255,.2)",
      }}
    >
        <Tilt>
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/50 backdrop-blur-xl p-6 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-card/60 hover:shadow-primary/20">
        <div className="relative space-y-5">

          {/* Header */}
          <div className="flex flex-col items-center gap-4">
            <img
              src={education.img}
              alt={education.school}
              className="h-16 w-16 rounded-2xl border border-border object-cover shadow-lg"
            />

            <div className="flex-1 text-center">
              <h3 className="text-xl font-bold text-foreground">
                {education.school}
              </h3>

              <p className="text-primary font-semibold">
                {education.degree}
              </p>

              <p className="text-sm text-muted-foreground">
                {education.location}
              </p>
            </div>
          </div>

          {/* Grade */}
          {education.grade && (
            <div className="rounded-xl border border-border bg-background/50 p-3">
              <span className="font-semibold">Current Grade:</span>{" "}
              {education.grade}
            </div>
          )}

          {/* Beschreibung */}
          <p className="leading-relaxed text-muted-foreground">
            {education.desc}
          </p>

        </div>
      </div>
      </Tilt>
    </VerticalTimelineElement>
  );
};

export default EducationCard;