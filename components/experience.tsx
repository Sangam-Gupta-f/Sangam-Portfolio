import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    company: "Musafir Baba",
    role: "Full Stack Web Developer",
    period: "Aug 2025 - Present", // Keeping dates as requested in prompt, assuming 2025 context
    location: "Onsite",
    description:
      "Handle end-to-end full stack web application development. Communicated with cross-functional teams to optimize results. Built performant frontend using Next.js and secure backend with Node.js following industry best practices.",
    skills: ["Next.js", "Node.js", "Full Stack", "Security"],
    href: "#",
  },
  {
    company: "BlackPapers Sarthies",
    role: "Web Developer Intern",
    period: "Dec 2024 - May 2025",
    location: "Remote",
    description:
      "Designed and deployed RESTful APIs for admin panels enabling seamless data management. Updated frontend UI components to match Figma designs with pixel-perfect precision. Participated in daily stand-ups and agile workflows.",
    skills: ["MERN Stack", "Tailwind CSS", "REST APIs", "Figma"],
    href: "#",
  },
]

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 lg:scroll-mt-24" aria-label="Work experience">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Experience</h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((job, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                  {job.period}
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-tight">
                    <div>
                      <a
                        className="inline-flex items-baseline font-medium leading-tight text-foreground hover:text-primary focus-visible:text-primary group/link text-base"
                        href={job.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${job.role} at ${job.company}`}
                      >
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                        <span>
                          {job.role} · <span className="inline-block">{job.company}</span>
                        </span>
                      </a>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-normal text-muted-foreground">{job.description}</p>
                  <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                    {job.skills.map((skill) => (
                      <li key={skill} className="mr-1.5 mt-2">
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent rounded-full px-3 py-1"
                        >
                          {skill}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
