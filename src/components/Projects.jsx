import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ProjectCard from './ProjectCard';
import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" className="bg-panel">
      <div className="section">
        <h2 className="section-title">Selected projects</h2>
        <div className="mt-10">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
        <Link to="/projects" className="text-link">
          All projects in detail <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
