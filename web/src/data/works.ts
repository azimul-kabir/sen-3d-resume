// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
  desc?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Awards',
  visitLabel: 'Visit',
  countLabel: (n) => `${n} works`,
  sections: [
    {
      id: 'reporting',
      no: '01',
      title: 'Regulatory Reporting',
      tagline: 'Bangladesh Bank',
      items: [
        { name: 'Classification & Provisioning', desc: 'Processing and reporting loan classification and provisioning to Bangladesh Bank.' },
        { name: 'IFRS 9 ECL implementation', desc: 'Part of the implementation team for expected-credit-loss based classification and provisioning, in compliance with Bangladesh Bank directives.' },
        { name: 'Credit Information System', meta: 'CIB', desc: 'Facilitating real-time reporting and correction in the CIS.' },
        { name: 'Supervisory returns', meta: 'ISS', desc: 'Integrated Supervision System (ISS), Large Loan and directors\' loan reporting.' },
      ],
    },
    {
      id: 'credit',
      no: '02',
      title: 'Credit & Risk',
      tagline: 'EXIM Bank · Uttara Branch',
      items: [
        { name: 'Credit appraisal', desc: 'Financial statement analysis, cash flow forecasting, DSCR calculation, risk grading and industry assessment.' },
        { name: 'Investment proposals', desc: 'Risk identification, mitigation strategies and covenant structuring for Retail, CMSME, Corporate and RMG clients.' },
        { name: 'Collateral & documentation', desc: 'Valuation review, forced sale value verification and legal documentation scrutiny.' },
      ],
      footer: 'Islamic banking · Temenos T24 · Excel',
    },
    {
      id: 'software',
      no: '03',
      title: 'Software',
      tagline: 'Android apps',
      items: [
        { name: 'Actua', meta: 'Open source', link: 'https://actua.azimulkabir.com', desc: 'A native Android client for Actual Budget, built with Kotlin and Jetpack Compose.' },
      { name: 'Sotorko', meta: 'Android', link: 'https://sotorko.azimulkabir.com', desc: 'A Bangla-first Android app that helps people spot scams on mobile financial services before they send money or share a PIN.' },
      { name: 'Kor', meta: 'Android', link: 'https://kor.azimulkabir.com', desc: 'Bangladesh personal income tax companion in English or Bangla. It works offline and keeps everything on the phone.' },
      { name: 'Reporting automation', meta: 'In-house', desc: 'In-house GUI applications, developed with the IT team, that automate reporting processes.' },
      ],
    },
    {
      id: 'learning',
      no: '04',
      title: 'Learning & Teaching',
      tagline: 'Training and qualifications',
      items: [
        { name: 'JAIBB', meta: '2023', desc: 'Junior Associate of the Institute of Bankers, Bangladesh.' },
        { name: 'IFRS 9: Financial Instruments', meta: '2025', desc: 'Training by the Institute of Chartered Accountants of Bangladesh.' },
        { name: 'Islamic banking reporting', meta: '2025', desc: 'Governance, Accounting and Reporting in Islamic Banking Products and Services, at BIBM.' },
        { name: 'CIB reporting, as trainer', meta: '2026', desc: 'Resource person at the online workshop "CIB Report Generation and Access Process", organized by EXIM Bank Training & Research Academy on 21 May 2026.' },
      ],
    },
  ],
}

// Section covers: add files under public/works/covers/ and map them by section id.
// Sections without a cover show a numbered placeholder.
export const SECTION_COVERS: Record<string, string> = {}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
