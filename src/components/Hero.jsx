import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import profile from '../assets/profile.jpeg';
import { links } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="relative">
      <div className="wrap flex flex-col justify-center py-14 md:min-h-[40rem] md:py-20">
        <div className="md:w-[52%] xl:w-1/2">
        <p className="text-lg font-medium text-muted">Naveen K, Senior Software Engineer</p>
        <h1 className="mt-4 max-w-[13ch] text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">
          I build backends that move money reliably.
        </h1>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">
          5+ years building REST APIs, microservices and financial applications with Java, Spring
          Boot and Node.js. Based in Madurai, India.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/#contact" className="btn-solid">
            Get in touch
          </Link>
          <Link to="/projects" className="btn-outline">
            See projects
          </Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-7">
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="text-link">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="text-link">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </div>
        </div>
      </div>

      <img
        src={profile}
        alt="Naveen K in a grey blazer"
        className="aspect-[4/5] w-full object-cover object-[53%_50%] grayscale sm:aspect-[5/4] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:h-full md:w-[42.5%]"
      />
    </section>
  );
}
