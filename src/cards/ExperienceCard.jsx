import { VerticalTimelineElement } from "react-vertical-timeline-component";
import Tilt from "react-parallax-tilt";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      date={experience.date}
      icon={
        <img
          src={experience.img}
          alt={experience.company}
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
          <div className="flex flex-col items-center gap-4 text-center">
            <img
              src={experience.img}
              alt={experience.company}
              className="h-16 w-16 rounded-2xl border border-border object-cover shadow-lg"
            />

            <div>
              <h3 className="text-xl font-bold text-foreground">
                {experience.role}
              </h3>

              <p className="text-sm font-semibold">
                {experience.company}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-center leading-relaxed text-muted-foreground">
            {experience.desc}
          </p>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {experience.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                {skill}
              </span>
            ))}
          </div>

        </div>
      </div>
      </Tilt>
    </VerticalTimelineElement>
  );
};

export default ExperienceCard;