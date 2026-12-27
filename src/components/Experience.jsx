import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      <div className="mt-10">
        {experience.map((job) => (
          <article
            key={job.company}
            className="grid gap-6 border-t border-line py-10 md:grid-cols-[1fr_1.7fr] md:gap-12"
          >
            <div>
              <h3 className="text-3xl leading-tight">{job.company}</h3>
              <p className="mt-1 font-semibold">{job.role}</p>
              <p className="mt-1 text-muted">
                {job.period}, {job.place}
              </p>
            </div>
            <div>
              <ul className="list-disc space-y-3 pl-5 leading-relaxed marker:text-accent">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.recognition && (
                <p className="mt-6 bg-panel p-5">
                  <strong>Recognized: </strong>
                  {job.recognition}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
