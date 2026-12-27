import { FaAws, FaDocker, FaJava, FaNodeJs } from 'react-icons/fa';
import {
  SiApachekafka,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiHibernate,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiSpringsecurity,
  SiTypescript,
  SiVuedotjs,
} from 'react-icons/si';
import { skillGroups } from '../data/portfolio';

const icons = {
  Java: FaJava,
  'Spring Boot': SiSpringboot,
  'Node.js': FaNodeJs,
  'Express.js': SiExpress,
  Python: SiPython,
  TypeScript: SiTypescript,
  'Hibernate/JPA': SiHibernate,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Redis: SiRedis,
  'Apache Kafka': SiApachekafka,
  GraphQL: SiGraphql,
  AWS: FaAws,
  Docker: FaDocker,
  'GitHub Actions': SiGithubactions,
  Git: SiGit,
  'Spring Security': SiSpringsecurity,
  React: SiReact,
  'Vue.js': SiVuedotjs,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <dl className="mt-10">
        {skillGroups.map((group) => (
          <div
            key={group.name}
            className="grid gap-3 border-t border-line py-6 md:grid-cols-[1fr_1.7fr] md:gap-12"
          >
            <dt className="font-display text-2xl font-extrabold">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg">
                {group.items.map((item) => {
                  const Icon = icons[item];
                  return (
                    <li key={item} className="inline-flex items-center gap-2">
                      {Icon && <Icon aria-hidden="true" className="text-xl text-accent-text" />}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
