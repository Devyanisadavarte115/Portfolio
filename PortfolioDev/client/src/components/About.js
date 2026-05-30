import { motion } from "framer-motion";

function About() {

  return (

    <div className="about" id="about">

      <motion.h1
        initial={{ opacity:0, x:-100 }}
        whileInView={{ opacity:1, x:0 }}
        transition={{ duration:1 }}
      >
        About Me
      </motion.h1>

      <motion.p
        initial={{ opacity:0 }}
        whileInView={{ opacity:1 }}
        transition={{ delay:0.5 }}
      >
        I am Devyani Sadavarte,
        currently pursuing M.Tech in
        Data Science and Artificial Intelligence.

        I have strong knowledge in Manual Testing,
        Automation Testing using Selenium and Java,
        SDLC, STLC, Regression Testing,
        Database Testing and Agile methodology.

        I am passionate about software quality,
        bug tracking and building reliable applications.
      </motion.p>

    </div>
  );
}

export default About;