import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import PageTransition from '../../components/PageTransition';
import FadeImage from '../../components/FadeImage';
import NotFound from './NotFound';

export default function ProjectPage() {
  const { slug } = useParams();
  const { content } = useContent();
  const index = content.projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const project = content.projects[index];
  const next = content.projects[(index + 1) % content.projects.length];
  const shots = project.project_images || [];
  const coverImage = project.thumbnail_url || shots[0]?.image_url;
  const projectTheme = project.slug === '3d-world-building' ? 'world' : 'play';

  return (
    <PageTransition>
      <article className="mx-auto max-w-page px-5 pb-24 pt-10 md:px-10 md:pt-16">
        <Link to={{ pathname: '/', hash: '#projects' }} className="text-sm underline underline-offset-4">
          All projects
        </Link>

        <header className={`project-detail-hero project-detail-hero--${projectTheme} mt-6 md:mt-8`}>
          {coverImage && <img src={coverImage} alt="" aria-hidden="true" className="project-detail-hero__image" />}
          <p className="project-detail-hero__eyebrow">SRG Studio <span>/</span> {project.category}</p>
          <h1 className="project-detail-hero__title">{project.title}</h1>
          <p className="project-detail-hero__description">{project.description}</p>
        </header>

        {(project.technologies?.length > 0 || project.live_url || project.repo_url) && <div className="mt-8 grid gap-8 border-t border-ink/20 pt-7 md:grid-cols-12">
          <dl className="space-y-5 text-sm md:col-span-3">
            {project.technologies?.length > 0 && (
              <div>
                <dt className="text-ink/70">Built with</dt>
                <dd className="mt-1 text-base">{project.technologies.join(', ')}</dd>
              </div>
            )}
            {(project.live_url || project.repo_url) && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {project.live_url && (
                  <a href={project.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-ink px-4 py-2 text-base font-medium hover:bg-ink hover:text-paper">
                    <ExternalLink size={15} aria-hidden="true" /> Visit project
                  </a>
                )}
                {project.repo_url && (
                  <a href={project.repo_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-base underline underline-offset-4">
                    <Github size={15} aria-hidden="true" /> Source code
                  </a>
                )}
              </div>
            )}
          </dl>
        </div>}

        {shots.length > 0 && (
          <ul className="mt-16 grid gap-y-14 md:mt-24 md:grid-cols-12 md:gap-x-10">
            {shots.map((s, i) => (
              <li key={s.id} className={i % 3 === 0 ? 'md:col-span-12' : i % 3 === 1 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'}>
                <FadeImage src={s.image_url} alt={s.caption || `${project.title} screenshot ${i + 1}`} className="w-full border border-ink/20" />
                {s.caption && <p className="mt-3 max-w-md text-sm text-ink/75">{s.caption}</p>}
              </li>
            ))}
          </ul>
        )}

        {content.projects.length > 1 && (
          <div className="mt-24 border-t border-ink/20 pt-8">
            <p className="text-sm text-ink/70">Next project</p>
            <Link to={`/projects/${next.slug}`} className="mt-2 inline-block font-display text-4xl underline-offset-8 hover:underline md:text-6xl">
              {next.title}
            </Link>
          </div>
        )}
      </article>
    </PageTransition>
  );
}
