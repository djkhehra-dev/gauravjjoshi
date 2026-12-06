import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProject, type Project } from "@/data/projects";

function ProjectNotFound() {
  return <main className="flex min-h-[70vh] items-center justify-center px-6 pt-32 text-center"><div><h1 className="text-project-title">Film not found</h1><Link to="/" className="mt-6 inline-block text-label text-brand-blue">Back to work</Link></div></main>;
}

function ProjectError({ reset }: { error: Error; reset: () => void }) {
  return <main className="flex min-h-[70vh] items-center justify-center px-6 pt-32 text-center"><button type="button" onClick={reset} className="text-label text-brand-blue">Try again</button></main>;
}

export const Route = createFileRoute("/project/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ params }) => {
    const project = getProject(params.slug);
    return {
      meta: project ? [
      { title: `${project.title.toUpperCase()} — GAURAV J JOSHI` },
      { name: "description", content: `${project.title}, directed by Gaurav J Joshi.` },
      { property: "og:title", content: `${project.title.toUpperCase()} — GAURAV J JOSHI` },
      { property: "og:description", content: `${project.title}, directed by Gaurav J Joshi.` },
      { property: "og:type", content: "video.other" },
      { name: "twitter:card", content: "summary_large_image" },
    ] : [],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
});

function ProjectPage() {
  const project = Route.useLoaderData() as Project | undefined;
  if (!project) return <ProjectNotFound />;

  return (
    <main className="project-main">
      <article className="project-article">
        <div className="project-player bg-muted">
          <iframe
            src={`https://player.vimeo.com/video/${project.vimeoId}${project.vimeoHash ? `?h=${project.vimeoHash}&` : "?"}title=0&byline=0&portrait=0&color=000000`}
            title={`${project.title} film`}
            className="h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>

        <div className="project-details">
          <div className={`stills-grid${project.slug === "good-earth-heritage-foundation" ? " stills-grid-4x5" : ""}`}>
            {project.stills.map((still, index) => (
              <img key={`${project.slug}-${index}`} src={still} alt={`${project.title} still ${index + 1}`} loading="lazy" />
            ))}
          </div>
          <div className="text-center text-credit">
            <h1 className="text-project-heading">{project.heading}</h1>
            <div className="project-credits">
              {project.credits.map((credit) => <p key={credit}>{credit}</p>)}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}