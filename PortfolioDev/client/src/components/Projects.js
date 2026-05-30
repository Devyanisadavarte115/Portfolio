import { motion } from "framer-motion";

function Projects() {

  const projects = [

    {
      title:"Hospital Management System",
      desc:"Tested hospital management application using functional, regression, sanity and database testing techniques.",
      github:"https://github.com"
    }

  ];

  return (

    <div className="projects-section" id="projects">

      <h1>Projects</h1>

      <div className="projects-container">

        {projects.map((project,index)=>(

          <motion.div
            className="project-card"
            key={index}

            initial={{ opacity:0, scale:0.5 }}
            whileInView={{ opacity:1, scale:1 }}

            transition={{
              duration:0.5,
              delay:index * 0.2
            }}

            whileHover={{
              y:-15
            }}
          >

            <h2>{project.title}</h2>

            <p>{project.desc}</p>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <button className="project-btn">
                View Project
              </button>
            </a>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default Projects;