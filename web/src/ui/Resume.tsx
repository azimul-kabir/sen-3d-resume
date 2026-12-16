import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/azimulk' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/azimul-kabir' },
]

interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  apps?: { name: string; about: string; icon: string; href: string }[]
  links?: { id: string; label: string; href: string }[]
}
const logo = (file: string, alt: string) => ({ src: `${import.meta.env.BASE_URL}images/${file}`, alt })

const RESUME: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2010',
      place: 'BRAC University',
      role: 'BBA in Finance',
      logo: logo('brac.png', 'BRAC University'),
    },
    {
      period: '2012',
      place: 'University of Southampton',
      role: 'MSc in Accounting & Finance',
      logo: logo('southampton.jpg', 'University of Southampton'),
    },
    {
      period: '2013 – 2023',
      place: 'EXIM Bank · Uttara Branch',
      logo: logo('exim.png', 'EXIM Bank'),
      role: 'Investment / Credit · MTO to Senior Principal Officer',
      points: [
        'End-to-end credit appraisal: financial statements, cash flow, DSCR and risk grading',
        'Investment proposals for Retail, CMSME, Corporate and RMG clients',
        'Collateral assessment, documentation and recovery',
      ],
    },
    {
      period: '2023 – Now',
      place: 'EXIM Bank · Head Office, MIS',
      logo: logo('exim.png', 'EXIM Bank'),
      role: 'First Assistant Vice President',
      points: [
        'Regulatory reporting to Bangladesh Bank',
        'Implementation team for IFRS 9 ECL-based classification and provisioning',
        'In-house applications with the IT team to automate reporting',
      ],
    },
    {
      period: 'Alongside',
      place: 'Independent app developer',
      apps: [
        { name: 'Actua', about: 'Android budgeting app', icon: 'actua.png', href: 'https://actua.azimulkabir.com' },
        { name: 'Sotorko', about: 'Android scam-detection app', icon: 'sotorko.png', href: 'https://sotorko.azimulkabir.com' },
        { name: 'Kor', about: 'Bangladesh income tax companion', icon: 'kor.svg', href: 'https://kor.azimulkabir.com' },
      ],
      links: SOCIAL_LINKS,
    },
  ],
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.apps && (
          <motion.ul className="tl-apps" variants={itemV}>
            {entry.apps.map((a) => (
              <li key={a.name}>
                <a href={a.href} target="_blank" rel="noopener noreferrer">
                  <img src={`${import.meta.env.BASE_URL}images/${a.icon}`} alt="" loading="lazy" />
                  <span>
                    <strong>{a.name}</strong>
                    {a.about}
                  </span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
        {entry.links && (
          <motion.div className="tl-logos" variants={itemV}>
            {entry.links.map((l) => {
              const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
              return (
                <a
                  key={l.id}
                  className="tl-logo"
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.label}
                  title={l.label}
                >
                  <Icon />
                </a>
              )
            })}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const data = RESUME
  return (
    <section className="resume" lang="en">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <img
        className="resume-photo"
        src={`${import.meta.env.BASE_URL}images/portrait.jpg`}
        alt="Azimul Kabir Apu"
        width={96}
        height={96}
      />
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
