const skills = {
  Languages: ["Java", "JavaScript", "Typescript"],
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "HTML5/CSS3", "Material UI", "Redux", "Shadcn UI", "React Query"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB", "SQL"],
  "Tools & Others": ["Git/GitHub", "Docker", "AWS EC2", "Linux", "Postman", "SEO", "DSA"],
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 lg:scroll-mt-24" aria-label="Technical skills">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Skills</h2>
      </div>

      <div className="grid gap-8">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium leading-5 text-primary transition-colors hover:bg-primary/20 hover:text-primary"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
