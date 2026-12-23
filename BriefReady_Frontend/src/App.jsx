import { useMemo, useState } from 'react'
import {
  ArrowRight, Check, CheckCircle2, CircleHelp, ClipboardCheck, Copy,
  FileText, HelpCircle, LoaderCircle, RefreshCw, Sparkles, WandSparkles,
  AlertCircle, Menu, X
} from 'lucide-react'

const exampleRequest = `Hi! I need a modern website for my handmade candle business. It should look premium and work well on phones. I want customers to see our products and contact us. Please make it quick because I want to launch soon. Maybe add online payment too. I will share product photos later.`

function makeDemoBrief(raw) {
  const text = raw.trim()
  const lower = text.toLowerCase()
  const has = (...terms) => terms.some(t => lower.includes(t))
  const confirmed = []
  const unclear = []
  const missing = []

  if (has('website', 'web app', 'webpage', 'site')) confirmed.push({ title: 'Website development', quote: '“website”', note: 'The client has requested a website.' })
  if (has('modern', 'premium', 'professional', 'minimal', 'clean')) unclear.push({ title: 'Visual direction', quote: text.match(/modern|premium|professional|minimal|clean/i)?.[0] || '“look”', note: 'The desired style is subjective. Ask for examples or brand references.' })
  if (has('phone', 'mobile', 'responsive')) confirmed.push({ title: 'Mobile-friendly experience', quote: text.match(/work well on phones|mobile|responsive/i)?.[0] || '“phones”', note: 'The website should work well on mobile devices.' })
  if (has('product', 'catalogue', 'catalog', 'items')) confirmed.push({ title: 'Product display', quote: '“products”', note: 'Customers should be able to view products.' })
  if (has('contact', 'get in touch', 'enquiry', 'inquiry')) confirmed.push({ title: 'Contact option', quote: '“contact us”', note: 'Visitors need a way to contact the business.' })
  if (has('payment', 'checkout', 'pay online', 'cart')) unclear.push({ title: 'Online payments', quote: text.match(/online payment|payment|checkout/i)?.[0] || '“payment”', note: 'Payment is mentioned as a possibility, not a confirmed requirement.' })
  if (has('quick', 'soon', 'launch')) unclear.push({ title: 'Timeline', quote: text.match(/quick|launch soon|soon/i)?.[0] || '“soon”', note: 'No specific deadline or launch date is provided.' })
  if (has('photos', 'images', 'pictures')) confirmed.push({ title: 'Product imagery', quote: text.match(/product photos|photos|images/i)?.[0] || '“photos”', note: 'The client plans to provide product images.' })

  const defaults = [
    ['Pages and navigation', 'Which pages are required (for example Home, About, Shop and Contact)?'],
    ['Content and copy', 'Who will provide the website text, product descriptions and brand information?'],
    ['Budget and deadline', 'What is the budget range and the exact target launch date?'],
    ['Brand assets', 'Can you share the logo, brand colours and any design references?']
  ]
  defaults.forEach(([title, question]) => {
    const key = title.toLowerCase()
    if ((key.includes('pages') && !has('page')) ||
        (key.includes('content') && !has('content', 'copy', 'text')) ||
        (key.includes('budget') && !has('budget', 'cost', 'price')) ||
        (key.includes('brand') && !has('logo', 'brand colour', 'brand colors'))) {
      missing.push({ title, question })
    }
  })
  if (!missing.length) missing.push({ title: 'Acceptance criteria', question: 'How will you decide that the finished website is complete and successful?' })
  if (!confirmed.length) confirmed.push({ title: 'Client request received', quote: text.slice(0, 100) + (text.length > 100 ? '…' : ''), note: 'The request was provided, but few concrete requirements were explicit.' })
  if (!unclear.length) unclear.push({ title: 'Scope and priorities', quote: '“project”', note: 'The request needs more detail before scope can be estimated confidently.' })

  return {
    projectTitle: 'Client project brief',
    summary: 'A first-draft brief based on the client message. Confirm all assumptions with the client before work begins.',
    confirmed, unclear, missing,
    deliverables: [
      'Agreed project scope and page list',
      'Approved design direction or reference examples',
      'Responsive website implementation',
      'Content and assets supplied by the client',
      'Testing and final handover'
    ],
    questions: [
      'What is the exact deadline or preferred launch date?',
      'Which pages and features are essential for the first version?',
      'Do you have a budget range for this project?',
      ...missing.slice(0, 3).map(item => item.question)
    ].filter((q, i, a) => a.indexOf(q) === i).slice(0, 6)
  }
}

function SectionCard({ title, count, tone, icon: Icon, children, subtitle }) {
  return <section className={`result-card ${tone}`}>
    <div className="result-heading">
      <div className="result-icon"><Icon size={18}/></div>
      <div className="result-title-wrap"><h3>{title}</h3><p>{subtitle}</p></div>
      <span className="count">{count}</span>
    </div>
    <div className="result-content">{children}</div>
  </section>
}

function App() {
  const [request, setRequest] = useState('')
  const [brief, setBrief] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [mode, setMode] = useState('demo')
  const [copied, setCopied] = useState(false)
  const [checked, setChecked] = useState([])
  const [mobileMenu, setMobileMenu] = useState(false)

  const completed = useMemo(() => checked.length, [checked])

  async function analyse() {
    if (!request.trim()) {
      setError('Paste a client request first so BriefReady has something to analyse.')
      return
    }
    setLoading(true); setError(''); setBrief(null); setChecked([])
    try {
      const apiUrl = import.meta.env.VITE_API_URL
      if (apiUrl) {
        const response = await fetch(`${apiUrl.replace(/\/$/, '')}/api/analyze`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ request: request.trim() })
        })
        if (!response.ok) throw new Error(`The analysis service returned ${response.status}.`)
        const data = await response.json()
const result = data.analysis

setBrief({
  projectTitle: 'Project brief',
  summary: result.project_summary,

  confirmed: (result.confirmed_requirements || []).map(item => ({
    title: item,
    note: 'Explicitly stated in the client request.'
  })),

  unclear: (result.unclear_requirements || []).map(item => ({
    title: item,
    note: 'This requirement needs further clarification.'
  })),

  missing: (result.missing_information || []).map(item => ({
    title: item,
    question: item
  })),

  deliverables: result.deliverables || [],
  questions: result.client_questions || []
})

setMode('live')
      } else {
        await new Promise(resolve => setTimeout(resolve, 850))
        setBrief(makeDemoBrief(request))
        setMode('demo')
      }
    } catch (e) {
      setError(`${e.message} Check that the backend is running and VITE_API_URL is configured. You can still try the demo without a backend.`)
    } finally { setLoading(false) }
  }

  function copyBrief() {
    if (!brief) return
    const text = [
      brief.projectTitle || 'Project brief',
      brief.summary || '',
      'CONFIRMED', ...(brief.confirmed || []).map(x => `- ${x.title}: ${x.note || ''} ${x.quote || ''}`),
      'UNCLEAR', ...(brief.unclear || []).map(x => `- ${x.title}: ${x.note || ''} ${x.quote || ''}`),
      'MISSING', ...(brief.missing || []).map(x => `- ${x.title}: ${x.question || ''}`),
      'DELIVERABLES', ...(brief.deliverables || []).map(x => `- ${x}`),
      'QUESTIONS FOR THE CLIENT', ...(brief.questions || []).map(x => `- ${x}`)
    ].join('\n')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true); setTimeout(() => setCopied(false), 1800)
    }).catch(() => setError('Clipboard access was blocked by your browser.'))
  }

  const hasResults = Boolean(brief)
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="BriefReady home">
        <img src="/briefready-logo.webp" alt="BriefReady logo"/>
      </a>
      <nav className={mobileMenu ? 'nav open' : 'nav'}>
        <a href="#how-it-works" onClick={() => setMobileMenu(false)}>How it works</a>
        <a href="#workspace" onClick={() => setMobileMenu(false)}>Workspace</a>
        <a href="#about" onClick={() => setMobileMenu(false)}>Why BriefReady</a>
      </nav>
      <a className="nav-cta" href="#workspace">Create a brief <ArrowRight size={16}/></a>
      <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"></span> LESS GUESSWORK. BETTER PROJECTS.</div>
          <h1>Before you build,<br/><em>make it clear.</em></h1>
          <p className="hero-lede">Turn scattered client messages into a project brief you can actually work with.</p>
          <div className="hero-actions">
            <a className="primary-btn" href="#workspace">Create your first brief <ArrowRight size={17}/></a>
            <a className="text-link" href="#how-it-works">See how it works <span>↗</span></a>
          </div>
          <div className="hero-note"><span className="tiny-check"><Check size={13}/></span> Know what's clear, what's confusing, and what's still missing.</div>
        </div>
        <div className="hero-art">
          <div className="art-blob blob-one"></div><div className="art-blob blob-two"></div>
          <div className="floating-note note-top"><Sparkles size={15}/> A little more clarity</div>
          <div className="paper-preview">
            <div className="paper-top"><span>PROJECT NOTES</span><span className="paper-dots">•••</span></div>
            <div className="paper-title">A clearer starting point.</div>
            <div className="paper-line wide"></div><div className="paper-line"></div>
            <div className="paper-label confirmed-label"><CheckCircle2 size={13}/> CONFIRMED</div>
            <div className="paper-line wide"></div><div className="paper-line short"></div>
            <div className="paper-label unclear-label"><CircleHelp size={13}/> NEEDS CLARITY</div>
            <div className="paper-line wide"></div>
            <div className="paper-footer"><span>BriefReady</span><span>01 / 01</span></div>
          </div>
          <div className="floating-note note-bottom"><span className="mini-spark">✳</span> From vague to ready.</div>
          <div className="hero-stamp">GOOD<br/>WORK<br/><b>STARTS<br/>HERE.</b></div>
        </div>
      </section>

      <section className="marquee-strip"><span>CLARITY IS A CREATIVE SUPERPOWER</span><i>✳</i><span>ASK BETTER QUESTIONS</span><i>✳</i><span>START WITH CONFIDENCE</span></section>

      <section className="how-section" id="how-it-works">
        <div className="section-intro">
          <div className="eyebrow">A SIMPLE THREE-STEP FLOW</div>
          <h2>Good projects start<br/>with <em>good questions.</em></h2>
          <p>BriefReady helps you turn the “we'll figure it out” parts into a plan everyone understands.</p>
        </div>
        <div className="steps">
          <article className="step"><div className="step-number">01</div><div className="step-icon lavender"><FileText/></div><h3>Paste the request</h3><p>Drop in the message, email or rough project idea from your client.</p></article>
          <article className="step"><div className="step-number">02</div><div className="step-icon coral"><WandSparkles/></div><h3>Find the gaps</h3><p>Requirements are sorted into confirmed, unclear and missing details.</p></article>
          <article className="step"><div className="step-number">03</div><div className="step-icon green"><ClipboardCheck/></div><h3>Get brief-ready</h3><p>Review the checklist and ask your client the right questions before work begins.</p></article>
        </div>
      </section>

      <section className="workspace-section" id="workspace">
        <div className="workspace-heading">
          <div><div className="eyebrow">YOUR CLARITY WORKSPACE</div><h2>Let's make sense<br/>of <em>the request.</em></h2></div>
          <div className="workspace-side-note">One message in.<br/><b>A clearer brief out.</b></div>
        </div>
        <div className="workspace-grid">
          <div className="input-panel">
            <div className="panel-top"><div><span className="step-kicker">START HERE / 01</span><h3>What did your client say?</h3></div><span className="input-badge">CLIENT REQUEST</span></div>
            <p className="panel-description">Paste the original message below. Don't worry if it's messy — that's what we're here for.</p>
            <textarea value={request} onChange={e => setRequest(e.target.value)} placeholder="Paste a client message, project idea or email here..." maxLength={8000}/>
            <div className="textarea-meta"><span>{request.length} / 8,000 characters</span><button className="example-btn" onClick={() => {setRequest(exampleRequest); setError('')}}>Try an example <ArrowRight size={14}/></button></div>
            {error && <div className="error-message"><AlertCircle size={16}/>{error}</div>}
            <button className="analyse-btn" onClick={analyse} disabled={loading || !request.trim()}>{loading ? <><LoaderCircle className="spin" size={18}/> Analysing request...</> : <><Sparkles size={18}/> Analyse my request <ArrowRight size={17}/></>}</button>
            <div className="privacy-note"><span>✳</span> Your client's words are the starting point. Review every suggestion before sharing.</div>
          </div>
          <div className="preview-panel">
            <div className="preview-top"><span className="step-kicker">WHAT YOU'LL GET / 02</span><span className="preview-status"><span></span> {hasResults ? 'BRIEF CREATED' : 'PREVIEW'}</span></div>
            <div className="preview-document">
              <div className="doc-brand"><img src="/briefready-logo.webp" alt="BriefReady"/></div>
              <h3>{hasResults ? (brief.projectTitle || 'Your project brief') : 'Your project brief'}</h3>
              <p className="doc-subtitle">{hasResults ? (brief.summary || 'Review the details below.') : 'A more confident way to kick off your next project.'}</p>
              <div className="preview-divider"></div>
              <div className="preview-row"><span className="preview-dot green-dot"></span><div><b>Confirmed</b><small>What the client has clearly asked for</small></div><span className="preview-count">{hasResults ? (brief.confirmed || []).length : '—'}</span></div>
              <div className="preview-row"><span className="preview-dot purple-dot"></span><div><b>Unclear</b><small>What needs a little more detail</small></div><span className="preview-count">{hasResults ? (brief.unclear || []).length : '—'}</span></div>
              <div className="preview-row"><span className="preview-dot coral-dot"></span><div><b>Missing</b><small>What hasn't been mentioned yet</small></div><span className="preview-count">{hasResults ? (brief.missing || []).length : '—'}</span></div>
              <div className="doc-bottom"><span>BUILT FOR BETTER BRIEFS</span><span>✳</span></div>
            </div>
            <div className="preview-caption"><Sparkles size={14}/> Structured, editable and ready for your review.</div>
          </div>
        </div>

        {hasResults && <div className="results-area" id="results">
          <div className="results-header"><div><div className="eyebrow">YOUR FIRST DRAFT IS READY</div><h2>Here's what we <em>found.</em></h2></div><button className="copy-all-btn" onClick={copyBrief}>{copied ? <Check size={16}/> : <Copy size={16}/>} {copied ? 'Copied!' : 'Copy full brief'}</button></div>
          {mode === 'demo' && <div className="demo-notice"><Sparkles size={16}/> Demo analysis is active. Connect the backend AI to enable live AI-generated results.</div>}
          <div className="results-columns">
            <SectionCard title="Confirmed" count={(brief.confirmed || []).length} tone="tone-green" icon={CheckCircle2} subtitle="Clearly stated by the client">
              {(brief.confirmed || []).map((item, i) => <div className="finding" key={i}><b>{item.title}</b>{item.quote && <blockquote>{item.quote}</blockquote>}<p>{item.note || item.description || ''}</p></div>)}
              {!brief.confirmed?.length && <p className="empty-state">Nothing confirmed yet.</p>}
            </SectionCard>
            <SectionCard title="Unclear" count={(brief.unclear || []).length} tone="tone-purple" icon={CircleHelp} subtitle="Needs clarification">
              {(brief.unclear || []).map((item, i) => <div className="finding" key={i}><b>{item.title}</b>{item.quote && <blockquote>{item.quote}</blockquote>}<p>{item.note || item.description || ''}</p></div>)}
              {!brief.unclear?.length && <p className="empty-state">Nothing unclear found.</p>}
            </SectionCard>
            <SectionCard title="Missing" count={(brief.missing || []).length} tone="tone-coral" icon={HelpCircle} subtitle="Not provided in the request">
              {(brief.missing || []).map((item, i) => <div className="finding" key={i}><b>{item.title}</b><p>{item.question || item.note || item.description || 'To be confirmed with the client.'}</p><span className="tbc">TO BE CONFIRMED</span></div>)}
              {!brief.missing?.length && <p className="empty-state">No missing details found.</p>}
            </SectionCard>
          </div>
          <div className="bottom-results-grid">
            <section className="list-card"><div className="list-card-heading"><div className="list-icon"><ClipboardCheck size={18}/></div><div><h3>Deliverables checklist</h3><p>Track what needs to be agreed and delivered.</p></div><span className="progress-count">{completed}/{(brief.deliverables || []).length}</span></div>
              <div className="progress-track"><span style={{width: `${(brief.deliverables?.length ? completed / brief.deliverables.length * 100 : 0)}%`}}/></div>
              {(brief.deliverables || []).map((item, i) => <label className="check-item" key={i}><input type="checkbox" checked={checked.includes(i)} onChange={() => setChecked(old => old.includes(i) ? old.filter(x => x !== i) : [...old, i])}/><span className="custom-check"><Check size={12}/></span><span className={checked.includes(i) ? 'checked-text' : ''}>{item}</span></label>)}
            </section>
            <section className="list-card questions-card"><div className="list-card-heading"><div className="list-icon question-icon"><CircleHelp size={18}/></div><div><h3>Questions for your client</h3><p>Get the conversation moving.</p></div></div>
              {(brief.questions || []).map((q, i) => <div className="question-item" key={i}><span>0{i + 1}</span><p>{q}</p></div>)}
              <button className="copy-questions" onClick={() => navigator.clipboard.writeText((brief.questions || []).join('\n')).then(() => {setCopied(true); setTimeout(() => setCopied(false), 1800)})}><Copy size={14}/> Copy questions</button>
            </section>
          </div>
          <div className="results-footer"><span><CheckCircle2 size={16}/> Review this draft with your client before treating anything as final.</span><button onClick={() => {setBrief(null); setRequest(''); setChecked([]); setError('')}}><RefreshCw size={15}/> Start a new brief</button></div>
        </div>}
      </section>

      <section className="closing-section" id="about">
        <div className="closing-spark">✳</div><div className="eyebrow">LESS ASSUMPTION. MORE ALIGNMENT.</div>
        <h2>Make room for the<br/><em>good work.</em></h2>
        <p>Clear expectations help good ideas become great projects.</p>
        <a className="primary-btn" href="#workspace">Build a clearer brief <ArrowRight size={17}/></a>
      </section>
    </main>

    <footer className="footer"><a href="#home" className="footer-brand"><img src="/briefready-logo.webp" alt="BriefReady"/></a><span>Turn vague requests into clear project briefs.</span><span className="copyright">© 2026 BriefReady</span></footer>
  </div>
}

export default App
