export default function ProjectCard({ project, detailed = false }) {
  const Title = detailed ? 'h2' : 'h3';
  return (
    <article className="grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_1.7fr] md:gap-12">
      <div>
        <Title className="text-3xl leading-tight">{project.title}</Title>
        <p className="mt-1 text-muted">{project.kind}</p>
      </div>
      <div>
        <p className="text-lg leading-relaxed">{project.summary}</p>
        {detailed && (
          <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed marker:text-accent">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <p className="mt-5 font-medium text-accent-text">{project.tech.join(', ')}</p>
      </div>
    </article>
  );
}
