import { experience } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import ExperienceItem from "@/components/ui/ExperienceItem";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[75rem] px-4 py-24 md:px-10">
      <SectionHeading
        eyebrow={experience.eyebrow}
        title={experience.heading}
        className="mb-14"
      />

      <div className="relative mx-auto max-w-4xl pl-8 md:pl-0">
        {/* Timeline line — fades from primary to a neutral hairline */}
        <div
          className="timeline-line absolute bottom-0 left-0 top-0 w-px -translate-x-1/2 md:left-1/2"
          aria-hidden="true"
        />

        <ol>
          {experience.roles.map((role, i) => (
            <ExperienceItem key={`${role.company}-${role.period}`} role={role} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
