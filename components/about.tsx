export default function About() {
  return (
    <section id="about" className="scroll-mt-16 lg:scroll-mt-24" aria-label="About me">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">About</h2>
      </div>
      <div className="text-muted-foreground space-y-4 leading-relaxed">
        <p>
          I'm a passionate Full Stack Developer based in{" "}
          <span className="text-foreground font-medium">Noida, India</span>, with a knack for building scalable web
          applications. My journey in tech is driven by a curiosity to solve real-world problems through code.
        </p>
        <p>
          Currently, I work as a{" "}
          <span className="text-primary font-medium">Full Stack Web Developer at Musafir Baba</span>, where I handle
          end-to-end web application development using Next.js and Node.js. I thrive in collaborative environments,
          communicating effectively with teams to deliver high-quality digital solutions.
        </p>
        <p>
          Previously, during my internship at <span className="text-foreground font-medium">BlackPapers Sarthies</span>,
          I honed my skills in designing RESTful APIs and creating responsive UIs that match pixel-perfect designs.
        </p>
        <p>
          When I'm not coding, you can find me solving problems on LeetCode (400+ solved!), exploring new technologies,
          or mentoring students to help them kickstart their tech careers.
        </p>
      </div>
    </section>
  )
}
