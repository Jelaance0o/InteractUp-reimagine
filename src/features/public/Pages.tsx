import { useState } from 'react';
import { ArrowUpRight, Search, ShieldCheck, BookOpen, Users, Mic, Sparkles } from 'lucide-react';

export function ProgramsPage() {
  const programs = [
    { no: '01', title: 'Speak & Fluency Circles', desc: 'A practice-first space for everyday communication, impromptu speaking and confidence.', icon: Mic, href: '/#booth' },
    { no: '02', title: 'Connect Circles', desc: 'Peer groups that make it easier to find collaborators, accountability and community.', icon: Users, href: '/#matchmaker' },
    { no: '03', title: 'Startup Launchpad', desc: 'Explore co-founder discovery, pitch practice and early-stage problem solving.', icon: Sparkles, href: '/#startup' },
    { no: '04', title: 'Mind Nutrients', desc: 'Peer-taught learning sessions where members teach what they know and learn together.', icon: BookOpen, href: '/#nutrients' },
  ];
  return <section className="public-page section-pad">
    <span className="mono">INTERACTUP / PROGRAMMES</span>
    <h1>Make learning<br/><i>an active sport.</i></h1>
    <p className="public-lede">A set of community-led initiatives for communication, connection and leadership. Programme schedules and availability are shared through the official community.</p>
    <div className="public-program-list">{programs.map(item => { const Icon = item.icon; return <article key={item.no}><span>{item.no}</span><div><h2>{item.title}</h2><p>{item.desc}</p></div><Icon size={28}/><a href={item.href} aria-label={`Explore ${item.title}`}><ArrowUpRight/></a></article>; })}</div>
    <a className="button button-dark" href="https://wa.me/918383848516" target="_blank" rel="noreferrer">Ask about joining <ArrowUpRight/></a>
  </section>;
}

export function AboutPage() {
  return <section className="public-page section-pad">
    <span className="mono">INTERACTUP / ABOUT</span>
    <h1>Potential grows<br/>when it meets <i>practice.</i></h1>
    <p className="public-lede">InteractUp is a student-led community focused on communication, peer connection and leadership development. Its central promise is simple: create places where people can practise, contribute and grow together.</p>
    <div className="about-manifesto"><span>01 / SPEAK</span><span>02 / CONNECT</span><span>03 / LEAD</span></div>
    <p>Membership is described by the organisation as free. Initiatives, volunteer opportunities and institutional programmes are presented separately so visitors can understand what is available and how to take the next step.</p>
    <a className="button button-dark" href="https://wa.me/918383848516" target="_blank" rel="noreferrer">Connect with InteractUp <ArrowUpRight/></a>
  </section>;
}

export function ContactPage() {
  return <section className="public-page section-pad">
    <span className="mono">INTERACTUP / CONTACT</span>
    <h1>Start with<br/><i>a conversation.</i></h1>
    <p className="public-lede">For community access, volunteer enquiries and general questions, use the official WhatsApp contact. University proposal requests can be prepared on the Immersion page.</p>
    <div className="contact-links"><a href="https://wa.me/918383848516" target="_blank" rel="noreferrer">WhatsApp · +91 83838 48516 <ArrowUpRight/></a><a href="/universities">University programmes <ArrowUpRight/></a></div>
  </section>;
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const privacy = kind === 'privacy';
  return <section className="public-page legal-page section-pad">
    <span className="mono">INTERACTUP / {privacy ? 'PRIVACY NOTICE' : 'TERMS OF USE'}</span>
    <h1>{privacy ? 'Your information.<br/><i>Your choice.</i>' : 'Clear expectations.<br/><i>Shared growth.</i>'}</h1>
    <p className="public-lede">This is a prototype notice for the frontend demonstration, not a substitute for an organisation-approved legal policy.</p>
    {privacy ? <>
      <h2>What this prototype stores</h2><p>Demo portal, admin, streak and form interactions may store sample data in your browser's localStorage. The data is not sent to an InteractUp database by this frontend.</p>
      <h2>Microphone and speech recognition</h2><p>The Speaker Booth requests microphone access only after you start a challenge. Audio visualisation is processed in the browser. If browser speech recognition is available, your browser provider may process speech according to its own terms. Do not use the booth for sensitive conversations.</p>
      <h2>External services</h2><p>WhatsApp and other external links are governed by their own privacy terms. The user chooses whether to open and send a message.</p>
      <h2>Before production</h2><p>The organisation must approve a privacy policy, retention periods, consent wording, contact details and any applicable legal disclosures before collecting real personal information.</p>
    </> : <>
      <h2>Demonstration only</h2><p>Portal sign-in, admin permissions, member records, points, task claims and requests are simulated. They do not create official accounts, award official points or update live organisational records.</p>
      <h2>Programme information</h2><p>University Immersion pricing is an indicative starting estimate based on the documented rate of ₹3,000 per student per day. It is not a binding quote or checkout flow.</p>
      <h2>Sample content</h2><p>Sample profiles, events, activities and certificate records are illustrative. They must not be represented as verified organisational records.</p>
      <h2>External links</h2><p>External destinations, including WhatsApp, are controlled by their respective providers.</p>
    </>}
  </section>;
}

export function CertificateVerifyPage() {
  const [code, setCode] = useState('');
  const [searched, setSearched] = useState(false);
  const valid = code.trim().toUpperCase() === 'IU-DEMO-2026-001';
  return <section className="public-page verify-page section-pad">
    <span className="mono">INTERACTUP / CERTIFICATE LOOKUP</span>
    <h1>Recognition,<br/><i>with a record.</i></h1>
    <p className="public-lede">Enter a certificate verification ID. This frontend demonstration includes one explicitly labelled sample record and does not verify real certificates.</p>
    <form className="verify-form" onSubmit={event => { event.preventDefault(); setSearched(true); }}>
      <label htmlFor="certificate-code">CERTIFICATE ID</label>
      <div><input id="certificate-code" value={code} onChange={event => { setCode(event.target.value); setSearched(false); }} placeholder="e.g. IU-DEMO-2026-001" required/><button className="button button-dark"><Search size={16}/> Verify ID</button></div>
    </form>
    {searched && <div className={valid ? 'verify-result is-valid' : 'verify-result'} role="status">
      {valid ? <><ShieldCheck size={26}/><div><b>Sample record found — demonstration only</b><p>Certificate holder: Sample Member 01<br/>Programme: Community Speaking Practice<br/>Issue year: 2026<br/>Record status: Illustrative sample, not an official certificate.</p></div></> : <><b>No sample record matched.</b><p>Check the ID or contact InteractUp for official certificate enquiries.</p></>}
    </div>}
  </section>;
}
