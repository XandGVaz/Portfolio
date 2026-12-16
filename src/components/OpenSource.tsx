import { useState } from 'react'
import { openSource, skillKey, skillName, type Contribution, type Lang, type OpenSourceRepo, type UI } from '../content.ts'
import { ArrowIcon, CheckIcon, ChevronIcon, GitHubIcon } from './Icons.tsx'
import SectionHeading from './SectionHeading.tsx'
import chipGif from '../assets/about/chip.gif'
import chipPng from '../assets/about/chip.png'
import webGif from '../assets/about/web.gif'
import webPng from '../assets/about/web.png'

const ICONS: Record<OpenSourceRepo['icon'], { gif: string; still: string }> = {
  agents: { gif: chipGif, still: chipPng },
  desktop: { gif: webGif, still: webPng },
}

interface ContributionProps {
  c: Contribution
  index: number
  repo: OpenSourceRepo
  t: UI
  lang: Lang
  open: boolean
  onToggle: () => void
}

function ContributionCard({ c, index, repo, t, lang, open, onToggle }: ContributionProps) {
  const panel = `oss-${repo.name}-${index}`
  return (
    <li className={`oss-pr ${open ? 'is-open' : ''}`}>
      <h4 className="oss-pr-heading">
        <button type="button" className="oss-pr-toggle" aria-expanded={open} aria-controls={panel} onClick={onToggle}>
          <span className="oss-pr-text">
            <span className="oss-pr-title">{c.title[lang]}</span>
            <span className={`oss-status is-${c.status}`}>
              {c.status === 'merged' && <CheckIcon size={12} />}
              {t.openSourceStatus[c.status]}
            </span>
          </span>
          <ChevronIcon />
        </button>
      </h4>
      <div id={panel} className="oss-pr-body" hidden={!open}>
        <ul className="project-points">
          {c.points[lang].map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

function RepoCard({ repo, t, lang }: { repo: OpenSourceRepo; t: UI; lang: Lang }) {
  const [open, setOpen] = useState<number | null>(null)
  const icon = ICONS[repo.icon]
  return (
    <article id={`opensource-${repo.name}`} className="card award-card oss-repo">
      <span className="award-card-mark" aria-hidden="true">
        <GitHubIcon size={150} />
      </span>
      <div className="award-card-top">
        <picture className="award-card-icon" aria-hidden="true">
          <source srcSet={icon.still} media="(prefers-reduced-motion: reduce)" />
          <img src={icon.gif} alt="" width={44} height={44} />
        </picture>
        <span className="pill mono">{repo.year}</span>
      </div>
      <p className="mono award-card-event">{repo.label}</p>
      <h3 className="award-card-title">{repo.title[lang]}</h3>
      <p className="award-card-detail">{repo.summary[lang]}</p>
      <ul className="tags" aria-label="Stack">
        {[...repo.ai, ...repo.stack].map((s) => (
          <li key={skillKey(s)} className="tag oss-tag">{skillName(s, lang)}</li>
        ))}
      </ul>

      <ul className="oss-prs">
        {repo.contributions.map((c, i) => (
          <ContributionCard
            key={c.title.en}
            c={c}
            index={i}
            repo={repo}
            t={t}
            lang={lang}
            open={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
          />
        ))}
      </ul>

      <a className="project-link oss-link oss-repo-link" href={repo.url} target="_blank" rel="noopener noreferrer">
        <GitHubIcon />
        {t.openSourceRepo}
        <span className="sr-only">: {repo.label} {t.awardsNewTab}</span>
        <ArrowIcon />
      </a>
    </article>
  )
}

export default function OpenSource({ t, lang }: { t: UI; lang: Lang }) {
  return (
    <section id="opensource" className="section">
      <div className="container">
        <SectionHeading eyebrow={t.openSourceEyebrow} title={t.openSourceTitle} />
        <ul className="award-grid">
          {openSource.map((repo) => (
            <li key={repo.name}>
              <RepoCard repo={repo} t={t} lang={lang} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
