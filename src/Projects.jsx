import { useFetchProjects } from "./FetchProjects";

const Projects = () => {
  const { loading, projects } = useFetchProjects();
  if (loading) {
    <section className="projects">
      <h2>Loading...</h2>
    </section>;
  }
  return (
    <section className="projects">
      <div className="title">
        <h2>Projects</h2>
        <div className="title-underline"></div>
        <div className="projects-center">
          {projects.map((project) => {
            const { id, img, title, url } = project;
            return (
              <a
                href={url}
                key={id}
                target="_blank"
                rel="noreferrer"
                className="project"
              >
                <img src={img} alt={title} className="img" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
