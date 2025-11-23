import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 lg:scroll-mt-24 mb-24" aria-label="Contact me">
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-background/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-foreground lg:sr-only">Contact</h2>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center">
        <h3 className="text-2xl font-bold text-foreground">Get In Touch</h3>
        <p className="mt-4 text-muted-foreground max-w-md mx-auto">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my
          best to get back to you!
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 text-sm text-slate-300">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <a href="mailto:sangamg7318@gmail.com" className="hover:text-primary transition-colors">
              sangamg7318@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <a href="tel:+917318293451" className="hover:text-primary transition-colors">
              +91-7318293451
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>Noida, Uttar Pradesh, India</span>
          </div>
        </div>

        <a
          href="mailto:sangamg7318@gmail.com"
          className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Say Hello
        </a>
      </div>

      <footer className="mt-24 text-sm text-muted-foreground">
        <p>Designed & Built by Sangam Gupta using Next.js, Tailwind CSS, and Shadcn UI.</p>
      </footer>
    </section>
  )
}
