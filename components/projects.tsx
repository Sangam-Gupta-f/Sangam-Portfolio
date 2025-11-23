"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Image from "next/image";

// Project data based on resume
const projects = [
  {
    title: "Foxai | AI Automation",
    description:
      "AI-powered automation platform which provide various AI services like AI agnets, AI Chatbots, Whatsapp bots, Telegram bots etc.",
    fullDescription:
      "A complete solution for water delivery services featuring secure authentication, real-time order tracking, and a RESTful API backend. The UI allows for seamless operations with dark/light mode toggles for better accessibility.",
    tags: [
      "n8n",
      "Socket.io",
      "OpenAI API",
      "AI Integration",
      "AI Agents",
      "AI Chatbots",
      "AI Whatsapp bots",
      "AI Telegram bots",
    ],
    metrics: ["Secure Auth", " AI Integration"],
    image: "/foxai.png",
    link: "https://foxai.in/",
    github: "https://github.com/Sangam-Gupta-f",
    date: "Nov 2025",
  },
  {
    title: "Tour and Travel Agency Website",
    description:
      "A comprehensive travel booking platform allowing users to book and customize tour packages with real-time pricing.",
    fullDescription:
      "Built a high-performance travel agency website using Next.js and Node.js. The platform features dynamic package customization, real-time pricing updates, and a secure payment integration. It includes a full admin panel for content management (CMS) and user dashboard. The implementation of SSR and SSG strategies resulted in lightning-fast load times.",
    tags: ["Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    metrics: ["Search visibility +90%", "Lead generation +85%"],
    image: "/musafirbaba.png",
    link: "https://musafirbaba.com/",
    github: "#",
    date: "July 2025",
  },
  {
    title: "FleetLink | Vehicle Booking",
    description:
      "Logistics and transport booking web app connecting users with vehicle owners for cargo needs.",
    fullDescription:
      "Developed a hassle-free logistics platform connecting users with available vehicles based on location, capacity, and timing. Features include real-time availability checks, secure booking flows, and a responsive design for on-the-go access.",
    tags: ["MERN Stack", "Tailwind CSS", "Redux", "Google Maps API"],
    metrics: ["Real-time availability", "Optimized routing"],
    image: "/fleet.png",
    link: "https://vehical-booking-system.vercel.app/",
    github: "https://github.com/Sangam-Gupta-f/Vehical-Booking-System",
    date: "April 2025",
  },
  {
    title: "AquaQuick | Water Delivery",
    description:
      "Scalable full-stack water delivery app with real-time order tracking and secure auth.",
    fullDescription:
      "A complete solution for water delivery services featuring secure authentication, real-time order tracking, and a RESTful API backend. The UI allows for seamless operations with dark/light mode toggles for better accessibility.",
    tags: ["MERN", "Tailwind CSS", "Postman", "Socket.io"],
    metrics: ["Responsive UI", "Secure Auth"],
    image: "/aquaquick.png",
    link: "https://aqua-quick.vercel.app/",
    github: "https://github.com/Sangam-Gupta-f/AquaQuick",
    date: "Nov 2021",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projects[0]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 lg:scroll-mt-24"
      aria-label="Selected projects"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">
          Projects
        </h2>
      </div>
      <div className="group/list">
        {projects.map((project, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <div
                className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50 mb-12 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>

                <div className="z-10 sm:col-span-2 mt-1">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={200}
                    height={120}
                    className="rounded border border-white/10 object-cover shadow-sm group-hover:border-white/20 transition-colors"
                  />
                </div>

                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-tight">
                    <span className="inline-flex items-center font-medium leading-tight text-foreground group-hover:text-primary transition-colors text-base">
                      {project.title}
                      <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </h3>
                  <p className="mt-2 text-sm leading-normal text-muted-foreground">
                    {project.description}
                  </p>

                  {project.metrics && project.metrics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.metrics.map((metric, i) => (
                        <span
                          key={i}
                          className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-0.5 rounded"
                        >
                          {metric}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul
                    className="mt-4 flex flex-wrap"
                    aria-label="Technologies used"
                  >
                    {project.tags.map((tag) => (
                      <li key={tag} className="mr-1.5 mt-1">
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary hover:bg-primary/20 border-transparent rounded-full px-2.5 py-0.5 text-xs"
                        >
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-card border-slate-700 text-card-foreground md:h-[90%] h-[80%] overflow-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  {project.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground mt-2">
                  {project.date}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-slate-700">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
                    Overview
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {project.fullDescription}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
                    Key Metrics
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.metrics?.map((metric, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400"></span>
                        {metric}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-slate-700 text-slate-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter className="flex sm:justify-start gap-4 border-t border-slate-800 pt-4">
                <Button
                  asChild
                  variant="default"
                  className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" /> View Project
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white bg-transparent"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" /> View Code
                  </a>
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        ))}
      </div>
      <div className="mt-12">
        <a
          className="inline-flex items-center font-medium leading-tight text-foreground group"
          aria-label="View Full Project Archive"
          href="https://github.com/Sangam-Gupta-f"
        >
          <span className="border-b border-transparent pb-px transition group-hover:border-primary motion-reduce:transition-none">
            View Full Project Archive
          </span>
          <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
