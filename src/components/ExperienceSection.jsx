import { VerticalTimeline } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { experiences } from "../data/experiences.js";
import ExperienceCard from "../cards/ExperienceCard";

export const ExperienceSection = () => {
    return (
        <section
            id="experience"
            className="relative z-10 mt-24 flex flex-col items-center px-4"
        >
            <div className="flex w-full max-w-7xl flex-col items-center gap-3">
                <h2 className="mt-5 text-center text-4xl font-bold text-foreground md:text-5xl">
                    Experience
                </h2>

                <p className="mb-10 text-center text-lg font-medium text-muted-foreground">
                    Here is an overview of my professional experience.
                </p>

                <VerticalTimeline>
                    {experiences.map((experience, index) => (
                        <ExperienceCard
                            key={`experience-${index}`}
                            experience={experience}
                        />
                    ))}
                </VerticalTimeline>
            </div>
        </section>
    );
};