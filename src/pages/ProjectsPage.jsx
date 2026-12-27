import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/portfolio';

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main>
        <div className="bg-accent text-[#141110]">
          <div className="wrap py-14 md:py-20">
            <h1 className="text-5xl leading-none md:text-7xl">Projects</h1>
            <p className="mt-5 max-w-[52ch] text-lg leading-relaxed">
              Client and product work across payments, messaging, education and AI.
            </p>
          </div>
        </div>
        <div className="wrap py-10 md:py-16">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} detailed />
          ))}
          <Link to="/#contact" className="btn-solid mt-4">
            Get in touch
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
