import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

export const metadata: Metadata = {
  title: "Sangam Gupta | Full Stack Developer",
  description:
    "Portfolio of Sangam Gupta, a Full Stack Developer specializing in MERN stack, Next.js, and scalable web solutions.",
  keywords: ["Full Stack Developer", "MERN Stack", "Next.js", "React", "Sangam Gupta", "Portfolio"],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(geist.className, geistMono.variable, "bg-background text-foreground antialiased leading-relaxed")}
      >
        {children}
      </body>
    </html>
  )
}
