import { motion } from "framer-motion";

function Experience() {

  return (

    <div
      className="experience-section"
      id="experience"
    >

      <h1>Experience</h1>

      <motion.div
        className="experience-card"

        initial={{ opacity:0, x:-100 }}
        whileInView={{ opacity:1, x:0 }}

        transition={{ duration:1 }}
      >

        <h2>
          Software Test Engineer
        </h2>

        <h3>
          TRIO Corporation
        </h3>

        <span>
          March 2021 - March 2022
        </span>

        <p>
          Worked on Hospital Management System (HIMS).
          Performed Functional Testing,
          Regression Testing,
          Sanity Testing,
          Database Testing and Bug Reporting.
          Prepared test cases,
          executed testing scenarios and validated outputs using SQL queries.
        </p>

      </motion.div>

    </div>
  );
}

export default Experience;