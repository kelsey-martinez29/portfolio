import type { Metadata } from "next"
import Link from "next/link"
import data from "@/data/portfolio.json"
import { profileUrl } from "@/lib/site"

const { personal, about, skills, experience, projects } = data
const title = `${personal.name} | Experience, Education & Projects`
const description = "Kelsey Martinez studies computer science at Sacramento State and works on AI evaluation, assistive technology, and programming education."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: profileUrl },
  openGraph: { title, description, url: profileUrl, type: "profile" },
}

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: profileUrl,
  mainEntity: {
    "@type": "Person",
    name: personal.name,
    description,
    url: profileUrl,
    sameAs: [personal.github, personal.linkedin],
  },
}

export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
      }} />

      <header className="space-y-3">
        <Link href="/" className="text-sm text-primary underline">Open the 3D portfolio</Link>
        <h1 className="text-4xl font-bold tracking-tight">{personal.name}</h1>
        <p className="text-xl text-muted-foreground">{personal.title}</p>
        {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Featured projects</h2>
        {projects.items.filter((project) => project.featured).map((project) => (
          <article key={project.title} className="space-y-1 border-b border-border pb-4">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p>{project.description}</p>
            <p className="text-sm text-muted-foreground">{project.tags.join(" · ")}</p>
            {(project.github || project.demo) && (
              <p className="flex flex-wrap gap-4 text-sm">
                {project.github && <a className="text-primary underline" href={project.github}>GitHub</a>}
                {project.demo && <a className="text-primary underline" href={project.demo}>Live site</a>}
              </p>
            )}
          </article>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Experience and education</h2>
        {experience.items.map((item) => (
          <article key={item.title} className="space-y-1 border-b border-border pb-4">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-muted-foreground">{item.company} · {item.period}</p>
            <ul className="list-disc space-y-1 pl-5">
              {item.description.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-semibold">Technical skills</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {skills.categories.map((category) => (
            <div key={category.title}>
              <dt className="font-semibold">{category.title}</dt>
              <dd className="text-muted-foreground">{category.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="flex flex-wrap gap-4 text-primary">
        <a className="underline" href={personal.github}>GitHub</a>
        <a className="underline" href={personal.linkedin}>LinkedIn</a>
        <a className="underline" href={`mailto:${personal.email}`}>Email</a>
      </footer>
    </main>
  )
}
