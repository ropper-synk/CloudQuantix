"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { Rocket, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  ourProjectsByCategory,
  projectCategoryTabs,
  type OurProject,
  type ProjectCategory,
} from "@/lib/our-projects"

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("websites")
  const projects = ourProjectsByCategory[activeCategory]

  return (
    <section
      id="projects"
      data-scroll-animate
      className="relative py-20 md:py-28 overflow-hidden scroll-animate-fade-up bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-200/15 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 px-4">
        <SectionHeading
          title="Our Projects"
          description="Websites, applications, and digital platforms delivered for businesses and institutions."
          icon={Rocket}
        />

        <nav
          className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3"
          aria-label="Project categories"
        >
          {projectCategoryTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={cn(
                "rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 border",
                activeCategory === tab.id
                  ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/25"
                  : "bg-white/80 text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/80"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div
          key={activeCategory}
          role="tabpanel"
          aria-label={projectCategoryTabs.find((t) => t.id === activeCategory)?.label}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {projects.length === 0 ? (
            <p className="col-span-full text-center text-slate-500 py-12">No projects in this category yet.</p>
          ) : (
            projects.map((project) => (
              <ProjectCard
                key={`${activeCategory}-${project.id}`}
                project={project}
                category={activeCategory}
              />
            ))
          )}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  category,
}: {
  project: OurProject
  category: ProjectCategory
}) {
  const [logoFailed, setLogoFailed] = useState(false)
  const showLogo = !project.hideLogo && category !== "websites" && !!project.logo

  const content = (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl",
        showLogo ? "min-h-[340px]" : "min-h-[220px]",
        "bg-white border border-slate-200/80",
        "shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300",
        "premium-card-border opacity-100"
      )}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-transparent to-indigo-500/0 opacity-0 group-hover:opacity-100 group-hover:from-blue-500/5 group-hover:to-indigo-500/10 transition-opacity duration-500 pointer-events-none" />

      {showLogo && (
        <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-slate-100 to-blue-50/50 shrink-0">
          {!logoFailed ? (
            <div className="flex h-full items-center justify-center p-6">
              <Image
                key={project.logo}
                src={project.logo!}
                alt={project.name}
                width={160}
                height={100}
                unoptimized
                className="max-h-28 w-auto object-contain"
                onError={() => setLogoFailed(true)}
              />
            </div>
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="text-4xl font-bold text-blue-600/30">{project.name.charAt(0)}</span>
            </div>
          )}
        </div>
      )}

      <div className={cn("relative flex flex-1 flex-col", showLogo ? "p-5" : "p-6 md:p-7")}>
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-2">
          {project.name}
        </h3>
        {project.tagline && (
          <p className="mt-1 text-xs font-medium text-blue-600/90 line-clamp-1">{project.tagline}</p>
        )}
        <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed line-clamp-4">
          {project.description}
        </p>
        {project.url && (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
            View project
            <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </article>
  )

  if (project.url) {
    return (
      <Link href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">
        {content}
      </Link>
    )
  }

  return content
}
