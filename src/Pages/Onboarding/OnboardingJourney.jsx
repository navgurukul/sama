import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Laptop, Play, Video, Check, CheckCircle2, ChevronLeft, ChevronRight, MessageCircle, Hammer,
  Building2, Archive, Handshake, ShieldCheck, Wrench, Truck, Store, Heart, Copy, Download,
  ClipboardList, X, ExternalLink, Clock, Sparkles, Users, Camera, PenLine, Flag, Menu,
} from 'lucide-react';
import {
  TAGLINE, DAYS, STOPS, SECTIONS, ROLE_FIELDS, VIDEOS, OWNER_CHECKLIST, SOURCES,
} from './onboardingData';
import { NGO_PARTNERS } from '../../data/ngoPartners';
import './onboarding.css';

/* ---------- homepage content (kept in sync with EditorialHome) ---------- */
const HOME_CORPORATE = [
  ['Amazon', 'p-amazon.png'], ['Microsoft', 'p-microsoft.png'], ['Accenture', 'p-accenture.png'], ['Capgemini', 'p-capgemini.svg'],
  ['Eaton', 'p-eaton.png'], ['S&P Global', 'p-sp-global.png'], ['Tiger Analytics', 'p-tiger-analytics.png'], ['Macquarie', 'p-macquarie.png'],
  ['DXC Technology', 'p-dxc.png'], ['Apexon', 'p-apexon.png'], ['Avid Learning', 'p-avid.png'], ['Fossil', 'p-fossil.svg'], ['SG Analytics', 'p-sga.svg'],
];
const LIVE_FALLBACK = { laptops: 21142, people: 422840, states: 22, districts: 68, carbon: 5803, ngos: 89 };
let liveCache = null;
/* same public endpoint and maths as the homepage impact counter */
function useLiveStats() {
  const [s, setS] = useState(liveCache || { ...LIVE_FALLBACK, live: false });
  useEffect(() => {
    if (liveCache) return undefined;
    let on = true;
    const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:8000' : 'https://sama-api.thesama.in';
    fetch(`${apiBase}/api/public/social-impact-stats`)
      .then((r) => r.json())
      .then((d) => {
        if (!d) return;
        const laptops = d.laptopsReceived || LIVE_FALLBACK.laptops;
        const people = d.beneficiariesImpacted || laptops * 20;
        liveCache = {
          laptops, people,
          states: d.statesImpacted || LIVE_FALLBACK.states,
          districts: d.districtsImpacted || LIVE_FALLBACK.districts,
          carbon: d.carbonEmissionsAvoided || Math.round((laptops * 274.5) / 1000),
          ngos: d.ngoPartners || LIVE_FALLBACK.ngos,
          live: true,
        };
        if (on) setS(liveCache);
      })
      .catch(() => {});
    return () => { on = false; };
  }, []);
  return s;
}
const inr = (n) => Number(n).toLocaleString('en-IN');

function LiveStats({ b }) {
  const s = useLiveStats();
  const items = [
    [inr(s.laptops), 'Laptops received'], [inr(s.people), 'People reached'], [s.states, 'States reached'],
    [s.districts, 'Districts reached'], [`${inr(s.carbon)}+ MT`, 'Carbon emissions avoided'], [s.ngos, 'NGO partners'],
  ];
  return (
    <div className="ob-live">
      <div className="ob-live-head">
        <h3>{b.title}</h3>
        <span className="ob-live-tag"><i /> {s.live ? 'Live impact data' : 'Latest impact data'}</span>
      </div>
      <p>{b.lead}</p>
      <div className="ob-live-grid">{items.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
    </div>
  );
}

function Vision2030() {
  const s = useLiveStats();
  const pct = Math.min(100, Math.max(1, Math.round((s.people / 1000000) * 100)));
  return (
    <div className="ob-vision">
      <span className="ob-eyebrow">Our vision for 2030</span>
      <h3>1 million <em>by 2030.</em></h3>
      <p>By 2030, we aim to reach 1 million women and young people across India. We take laptops that companies no longer need, refurbish them, and give them to people who will use them to study and earn. Every laptop we repurpose stays out of a landfill and helps someone become more independent. Your work is part of this number.</p>
      <div className="ob-vision-row"><span><b>{inr(s.people)}</b> people reached</span><span><b>10,00,000</b> by 2030</span></div>
      <div className="ob-goal-bar ob-goal-bar--light"><i style={{ width: `${pct}%` }} /></div>
      <div className="ob-vision-ticks"><span>0</span><span>2.5 lakh</span><span>5 lakh</span><span>7.5 lakh</span><span>10 lakh</span></div>
    </div>
  );
}

function PartnerWall({ b }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="ob-block">
      <button type="button" className="ob-btn ob-btn--ghost" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Hide the full partner wall' : b.title} <ChevronRight size={16} className={open ? 'ob-rot' : ''} />
      </button>
      {open && (
        <div className="ob-wall">
          <h4>Corporate fleet and asset donors</h4>
          <div className="ob-logos ob-logos--wall">{HOME_CORPORATE.map(([n, f]) => (
            <div key={n} className="ob-logo" title={n}><img src={`/img/${f}`} alt={n} loading="lazy" /></div>
          ))}</div>
          <h4>Implementation and community partners</h4>
          <div className="ob-logos ob-logos--wall">{NGO_PARTNERS.map((p) => (
            <div key={p.id} className="ob-logo ob-logo--ngo" title={`${p.name}${p.sub ? ` · ${p.sub}` : ''}`}>
              <img src={p.logo} alt={p.name} loading="lazy" onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('span'), { textContent: p.name })); }} />
            </div>
          ))}</div>
          <div className="ob-chips ob-chips--trust">{b.trust.map((t) => <span key={t}>★ {t}</span>)}</div>
        </div>
      )}
    </div>
  );
}

function Stories({ b }) {
  const ref = useRef(null);
  const nudge = (d) => { const el = ref.current; if (el) el.scrollBy({ left: d * (el.clientWidth * 0.8), behavior: 'smooth' }); };
  return (
    <div className="ob-block">
      <div className="ob-stories-head">
        <div><h3>{b.title}</h3><p>{b.lead}</p></div>
        <div className="ob-stories-arrows">
          <button type="button" className="ob-iconbtn" onClick={() => nudge(-1)} aria-label="Previous story"><ChevronLeft size={18} /></button>
          <button type="button" className="ob-iconbtn" onClick={() => nudge(1)} aria-label="Next story"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="ob-stories" ref={ref}>
        {b.items.map(([name, place, img, quote, text]) => (
          <article key={name} className="ob-storycard">
            <img src={`/${img}`} alt="" loading="lazy" />
            <div>
              <p className="ob-storyq">“{quote}”</p>
              <p>{text}</p>
              <span className="ob-place"><b>{name}</b> · {place}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- helpers ---------- */
const STOP_ICON = { desk: Building2, box: Archive, hand: Handshake, shield: ShieldCheck, wrench: Wrench, truck: Truck, store: Store, heart: Heart };
const stopIndex = (key) => STOPS.findIndex((s) => s.key === key);

function readUser() {
  try {
    const a = JSON.parse(localStorage.getItem('_AuthSama_')) || [];
    const role = JSON.parse(localStorage.getItem('role'));
    return { name: a[0]?.name || '', email: a[0]?.email || '', role: String(role || a[0]?.role || '') };
  } catch (e) {
    return { name: '', email: '', role: '' };
  }
}

function useStore(key) {
  const [state, setState] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (e) { /* storage blocked */ }
  }, [key, state]);
  const set = useCallback((path, value) => setState((s) => ({ ...s, [path]: value })), []);
  return [state, set, setState];
}

/* every question in the guide, in order (for the answers drawer + progress) */
const ALL_QUESTIONS = SECTIONS.flatMap((s) => s.blocks.flatMap((b) => {
  if (b.type === 'task') return b.qs.map(([id, q]) => ({ id, q, sec: s, kind: b.kind }));
  if (b.type === 'hunt') return [
    { id: `${b.id}-redesign`, q: 'Your redesign: describe the new visual and write the new caption.', sec: s, kind: 'do' },
  ];
  return [];
}));

const TodoNote = ({ children }) => (
  <p className="ob-todo"><PenLine size={14} aria-hidden="true" /> <span>{children}</span></p>
);

/* ---------- small blocks ---------- */
function VideoCard({ id }) {
  const v = VIDEOS[id];
  const [open, setOpen] = useState(false);
  if (!v) return null;
  const Icon = v.photos ? Camera : Video;
  return (
    <div className={`ob-video${v.url ? ' is-ready' : ''}`}>
      <div className="ob-video-thumb" aria-hidden="true">
        <span className="ob-play">{v.url ? <Play size={20} /> : <Icon size={20} />}</span>
      </div>
      <div className="ob-video-body">
        <span className="ob-kicker"><Video size={13} aria-hidden="true" /> {v.photos ? 'Video or photos' : v.series ? 'Video series' : 'Video'} · recorded by {v.by}</span>
        <h4>{v.title}</h4>
        {v.url ? (
          <a className="ob-link" href={v.url} target="_blank" rel="noopener noreferrer">Watch now <ExternalLink size={14} /></a>
        ) : (
          <>
            <span className="ob-pill ob-pill--wait">Coming soon</span>
            <button type="button" className="ob-textbtn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              {open ? 'Hide brief' : 'What it will show'}
            </button>
            {open && <p className="ob-brief">{v.brief}</p>}
          </>
        )}
      </div>
    </div>
  );
}

function TaskBox({ block, answers, setAnswer }) {
  const isDo = block.kind === 'do';
  return (
    <div className="ob-task">
      <div className="ob-task-head">
        <span className="ob-task-tag">{isDo ? <Hammer size={14} /> : <MessageCircle size={14} />} New joinee task · {isDo ? 'Do' : 'Think'}{block.title ? `: ${block.title}` : ''}</span>
      </div>
      {block.lead && <p className="ob-task-lead">{block.lead}</p>}
      {block.link && (
        <a className="ob-btn ob-btn--ghost" href={block.link[1]} target="_blank" rel="noopener noreferrer">{block.link[0]} <ExternalLink size={14} /></a>
      )}
      <ol className="ob-qs">
        {block.qs.map(([id, q]) => (
          <li key={id}>
            <label htmlFor={id}>{q}</label>
            <textarea id={id} rows={3} placeholder="Your answer, in your own words…" value={answers[id] || ''} onChange={(e) => setAnswer(id, e.target.value)} />
            {answers[id] && <span className="ob-saved"><Check size={12} /> Saved</span>}
          </li>
        ))}
      </ol>
      <p className="ob-task-foot">There are no right or wrong answers. We want your fresh perspective.</p>
    </div>
  );
}

function HuntBox({ block, answers, setAnswer }) {
  return (
    <div className="ob-task">
      <div className="ob-task-head"><span className="ob-task-tag"><Hammer size={14} /> New joinee task · Do: {block.title}</span></div>
      <p className="ob-task-lead"><b>1.</b> Find these posts on Sama’s LinkedIn page and tick them off.</p>
      <ul className="ob-hunt">
        {block.posts.map(([label, href], i) => {
          const id = `${block.id}-found-${i}`;
          return (
            <li key={id} className={answers[id] ? 'is-found' : ''}>
              <button type="button" className="ob-check" aria-pressed={!!answers[id]} onClick={() => setAnswer(id, !answers[id])}>
                {answers[id] ? <Check size={14} /> : null}
              </button>
              <span>{label}</span>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${label} on LinkedIn`}><ExternalLink size={14} /></a>
            </li>
          );
        })}
      </ul>
      {block.todo && <TodoNote>{block.todo}</TodoNote>}
      <p className="ob-task-lead"><b>2.</b> {block.redesign}</p>
      <ol className="ob-qs ob-qs--plain">
        <li>
          <label htmlFor={`${block.id}-redesign`}>Your redesign: describe the new visual and write the new caption.</label>
          <textarea id={`${block.id}-redesign`} rows={4} placeholder="New caption, and what the visual would look like…" value={answers[`${block.id}-redesign`] || ''} onChange={(e) => setAnswer(`${block.id}-redesign`, e.target.value)} />
        </li>
      </ol>
      <label className="ob-tick">
        <input type="checkbox" checked={!!answers[`${block.id}-shared`]} onChange={(e) => setAnswer(`${block.id}-shared`, e.target.checked)} />
        <span><b>3.</b> {block.share}</span>
      </label>
    </div>
  );
}

function Block({ b, answers, setAnswer, roleInfo, setRoleInfo, canEdit }) {
  switch (b.type) {
    case 'text':
      return <div className="ob-block">{b.title && <h3>{b.title}</h3>}<p>{b.text}</p></div>;
    case 'note':
      return (
        <div className="ob-note">
          <span className="ob-kicker"><PenLine size={13} /> {b.title}</span>
          {b.text ? <p>{b.text}</p> : <TodoNote>{b.todo}</TodoNote>}
        </div>
      );
    case 'video':
      return <VideoCard id={b.id} />;
    case 'list':
      return (
        <div className="ob-block">
          {b.title && <h3>{b.title}</h3>}
          {b.lead && <p>{b.lead}</p>}
          <ul className="ob-list">{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      );
    case 'steps':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          <ol className="ob-steps">{b.items.map((t, i) => {
            const [h, ...rest] = t.split(': ');
            return <li key={t}><span className="ob-step-n">{i + 1}</span><p>{rest.length ? <><b>{h}:</b> {rest.join(': ')}</> : t}</p></li>;
          })}</ol>
        </div>
      );
    case 'pair':
      return (
        <div className="ob-block">
          {b.title && <h3>{b.title}</h3>}
          <div className="ob-pair">{b.items.map(([h, t]) => <div key={h}><h4>{h}</h4><p>{t}</p></div>)}</div>
        </div>
      );
    case 'stats':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          <div className="ob-stats">{b.items.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
          {b.source && <p className="ob-source">{b.source}</p>}
        </div>
      );
    case 'callout':
      return <div className="ob-callout"><Sparkles size={16} aria-hidden="true" /><p>{b.text}</p></div>;
    case 'source':
      return <p className="ob-source">{b.text}</p>;
    case 'initiatives':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          <div className="ob-inits">{b.items.map(([h, t, img], i) => (
            <div key={h} className="ob-init">
              <div className="ob-init-img" style={{ backgroundImage: `url(/${img})` }}><span>{i + 1}</span></div>
              <h4>{h}</h4><p>{t}</p>
            </div>
          ))}</div>
          {b.foot && <p className="ob-source">{b.foot}</p>}
        </div>
      );
    case 'table':
      return (
        <div className="ob-block">
          {b.title && <h3>{b.title}</h3>}
          <div className="ob-table-wrap"><table className="ob-table">
            <thead><tr>{b.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table></div>
        </div>
      );
    case 'partners':
      return (
        <div className="ob-block">
          <div className="ob-partners">
            <div>
              <h3>Corporate partners</h3>
              <div className="ob-logos">{b.corporate.map(([n, src]) => (
                <div key={n} className="ob-logo" title={n}>{src ? <img src={`/${src}`} alt={n} loading="lazy" /> : <span>{n}</span>}</div>
              ))}</div>
            </div>
            <div>
              <h3>Implementation partners</h3>
              <div className="ob-chips">{b.implementation.map((n) => <span key={n}>{n}</span>)}</div>
            </div>
          </div>
          <p className="ob-source">{b.foot}</p>
          {b.todo && <TodoNote>{b.todo}</TodoNote>}
        </div>
      );
    case 'process':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          <ol className="ob-process">{b.items.map((t, i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
        </div>
      );
    case 'rms':
      return (
        <div className="ob-rms" aria-label="RMS status flow">
          {b.items.map((t, i) => (
            <React.Fragment key={t}><span className="ob-rms-chip">{t}</span>{i < b.items.length - 1 && <ChevronRight size={14} aria-hidden="true" />}</React.Fragment>
          ))}
        </div>
      );
    case 'channel':
      return (
        <div className="ob-channel">
          <span className="ob-channel-n">{b.n}</span>
          <div>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
            {b.table && (
              <div className="ob-table-wrap"><table className="ob-table">
                <thead><tr>{b.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
              </table></div>
            )}
            {b.video && <VideoCard id={b.video} />}
            {b.next && <p className="ob-next"><Flag size={14} aria-hidden="true" /> {b.next}</p>}
            {b.story && <div className="ob-callout ob-callout--story"><Heart size={16} aria-hidden="true" /><p><b>Story:</b> {b.story}</p></div>}
          </div>
        </div>
      );
    case 'story':
      return (
        <div className="ob-story">
          {b.img && <img src={`/${b.img}`} alt="" loading="lazy" />}
          <div><h3>{b.title}</h3><p>{b.text}</p></div>
        </div>
      );
    case 'chips':
      return (
        <div className="ob-block"><h3>{b.title}</h3>
          <div className="ob-chips ob-chips--green">{b.items.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      );
    case 'saathis':
      return (
        <div className="ob-block"><h3>{b.title}</h3>
          <div className="ob-saathis">{b.items.map((s) => (
            <div key={s.name} className={`ob-saathi${s.upcoming ? ' is-upcoming' : ''}`}>
              <div className="ob-avatar">{s.img ? <img src={`/${s.img}`} alt="" loading="lazy" /> : <span>{s.name[0]}</span>}</div>
              <div>
                <h4>{s.name}{s.upcoming && <span className="ob-pill">Upcoming</span>}</h4>
                <span className="ob-place">{s.place || <em>{s.todo}</em>}</span>
                <p>{s.text}</p>
              </div>
            </div>
          ))}</div>
        </div>
      );
    case 'goal': {
      const pct = Math.round((b.now / b.target) * 100);
      return (
        <div className="ob-goal">
          <div className="ob-goal-top"><b>{b.now}</b><span>of {b.target} Sama Digi Kendras · target March 2027</span></div>
          <div className="ob-goal-bar"><i style={{ width: `${pct}%` }} /></div>
          <p>{b.label}</p>
        </div>
      );
    }
    case 'feature':
      return (
        <div className="ob-feature">
          {b.img && <div className="ob-feature-img" style={{ backgroundImage: `url(/${b.img})` }} />}
          <div className="ob-feature-body">
            <h3>{b.title}</h3>
            <p>{b.text}</p>
            {b.stats && <div className="ob-stats ob-stats--sm">{b.stats.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>}
            {b.link && <a className="ob-link" href={b.link[1]} target="_blank" rel="noopener noreferrer">{b.link[0]} <ExternalLink size={14} /></a>}
          </div>
        </div>
      );
    case 'channels':
      return (
        <div className="ob-block"><h3>{b.title}</h3>
          <div className="ob-channels">{b.items.map(([l, href, todo]) => (
            <a key={l} href={href} target="_blank" rel="noopener noreferrer" className="ob-channel-link">
              <span>{l}</span><ExternalLink size={14} />
              {todo && <small>{todo}</small>}
            </a>
          ))}</div>
        </div>
      );
    case 'live':
      return <LiveStats b={b} />;
    case 'vision2030':
      return <Vision2030 />;
    case 'wall':
      return <PartnerWall b={b} />;
    case 'stories':
      return <Stories b={b} />;
    case 'quote':
      return (
        <div className="ob-quote">
          <span className="ob-eyebrow">{b.eyebrow}</span>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
          {b.vision && <div className="ob-quote-vision"><span className="ob-kicker">Vision</span><p>{b.vision}</p></div>}
        </div>
      );
    case 'film':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          <div className="ob-film"><iframe src={b.src} title={b.title} allow="autoplay; fullscreen" loading="lazy" /></div>
          {b.note && <p className="ob-source">{b.note}</p>}
        </div>
      );
    case 'facts':
      return (
        <div className="ob-block ob-facts">
          {b.eyebrow && <span className="ob-eyebrow">{b.eyebrow}</span>}
          <h3>{b.title}</h3>
          {b.lead && <p>{b.lead}</p>}
          <div className="ob-facts-grid">{b.items.map(([n, l, src]) => (
            <div key={n}><b>{n}</b><span>{l}</span><small>{src}</small></div>
          ))}</div>
          {b.foot && <p className="ob-source">{b.foot}</p>}
        </div>
      );
    case 'cards':
      return (
        <div className="ob-block">
          {b.eyebrow && <span className="ob-eyebrow">{b.eyebrow}</span>}
          <h3>{b.title}</h3>
          {b.lead && <p>{b.lead}</p>}
          <div className="ob-cards">{b.items.map(([h, t], i) => (
            <div key={h}><span className="ob-cards-n">{String(i + 1).padStart(2, '0')}</span><h4>{h}</h4><p>{t}</p></div>
          ))}</div>
        </div>
      );
    case 'pipeline':
      return (
        <div className="ob-block">
          <h3>{b.title}</h3>
          {b.lead && <p>{b.lead}</p>}
          <div className="ob-pipe">
            {(() => { let n = 0; return b.phases.map(([ph, steps]) => (
              <div key={ph} className="ob-pipe-phase">
                <span className="ob-pipe-ph">{ph}</span>
                <div className="ob-pipe-steps">{steps.map(([h, t, img]) => { n += 1; return (
                  <div key={h} className="ob-pipe-step">
                    <img src={`/${img}`} alt="" loading="lazy" />
                    <div><span className="ob-cards-n">{String(n).padStart(2, '0')}</span><h4>{h}</h4><p>{t}</p></div>
                  </div>
                ); })}</div>
              </div>
            )); })()}
          </div>
          {b.foot && <div className="ob-callout"><ShieldCheck size={16} aria-hidden="true" /><p>{b.foot}</p></div>}
        </div>
      );
    case 'faces':
      return (
        <figure className="ob-faces">
          <img src={`/${b.img}`} alt="A collage of young women and girls across India holding and working on their refurbished laptops" loading="lazy" />
          <figcaption><h3>{b.title}</h3><p>{b.text}</p></figcaption>
        </figure>
      );
    case 'task':
      return <TaskBox block={b} answers={answers} setAnswer={setAnswer} />;
    case 'hunt':
      return <HuntBox block={b} answers={answers} setAnswer={setAnswer} />;
    case 'role':
      return (
        <div className="ob-role">
          <h3><Users size={18} aria-hidden="true" /> Your role</h3>
          <dl>
            {ROLE_FIELDS.map(([k, label]) => (
              <div key={k}>
                <dt>{label}</dt>
                <dd>
                  {canEdit ? (
                    <input value={roleInfo[k] || ''} placeholder="To be filled" onChange={(e) => setRoleInfo(k, e.target.value)} aria-label={label} />
                  ) : (roleInfo[k] || <em>To be filled by your manager</em>)}
                </dd>
              </div>
            ))}
          </dl>
          {canEdit && <p className="ob-source">You can edit these as an admin. They are saved in this browser.</p>}
        </div>
      );
    default:
      return null;
  }
}

/* ---------- laptop journey tracker ---------- */
function Tracker({ reached, current }) {
  const ref = useRef(null);
  /* on narrow screens the strip scrolls: keep the laptop in view */
  useEffect(() => {
    const el = ref.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    const laptop = el.querySelector('.ob-laptop');
    if (laptop) el.scrollTo({ left: Math.max(0, laptop.offsetLeft - el.clientWidth / 2 + 60), behavior: 'smooth' });
  }, [reached]);
  return (
    <div className="ob-tracker" ref={ref} aria-label="Where our laptop has reached">
      <div className="ob-track">
        <div className="ob-track-fill" style={{ width: `${(reached / (STOPS.length - 1)) * 100}%` }} />
        {STOPS.map((s, i) => {
          const I = STOP_ICON[s.icon];
          return (
            <div key={s.key} className={`ob-stop${i <= reached ? ' is-done' : ''}${i === current ? ' is-here' : ''}`} style={{ left: `${(i / (STOPS.length - 1)) * 100}%` }}>
              <span className="ob-stop-dot"><I size={13} aria-hidden="true" /></span>
              <span className="ob-stop-label">{s.label}</span>
            </div>
          );
        })}
        <div className="ob-laptop" style={{ left: `${(reached / (STOPS.length - 1)) * 100}%` }} aria-hidden="true"><Laptop size={18} /></div>
      </div>
    </div>
  );
}

/* ================================ page ================================ */
export default function OnboardingJourney() {
  const user = useMemo(readUser, []);
  const isAdmin = user.role.toLowerCase().includes('admin');
  const key = `sama-onboarding:v1:${user.email || 'guest'}`;
  const [store, setKey] = useStore(key);
  const answers = store.answers || {};
  const done = useMemo(() => store.done || {}, [store.done]);
  const roleInfo = store.role || {};
  const owner = store.owner || {};
  const setAnswer = useCallback((id, v) => setKey('answers', { ...(store.answers || {}), [id]: v }), [setKey, store.answers]);
  const setRoleInfo = useCallback((id, v) => setKey('role', { ...(store.role || {}), [id]: v }), [setKey, store.role]);

  const [view, setView] = useState('intro'); // 'intro' | section id
  const [panel, setPanel] = useState(null); // 'answers' | 'owner' | 'menu'
  const [toast, setToast] = useState('');
  const mainRef = useRef(null);

  const idx = SECTIONS.findIndex((s) => s.id === view);
  const sec = SECTIONS[idx];
  const doneCount = SECTIONS.filter((s) => done[s.id]).length;
  const answered = ALL_QUESTIONS.filter((q) => (answers[q.id] || '').trim()).length;

  /* laptop position = furthest completed section's stop */
  const reached = useMemo(() => {
    let r = 0;
    SECTIONS.forEach((s) => { if (done[s.id]) r = Math.max(r, stopIndex(s.stop)); });
    return r;
  }, [done]);
  const lastDone = [...SECTIONS].reverse().find((s) => done[s.id]);

  const go = (id) => {
    setView(id);
    setPanel(null);
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  };
  const flash = (t) => { setToast(t); setTimeout(() => setToast(''), 2400); };

  const completeAndNext = () => {
    setKey('done', { ...done, [sec.id]: true });
    const next = SECTIONS[idx + 1];
    if (sec.n === 8 || sec.n === 13) { go(`end-${sec.day}`); return; }
    if (next) go(next.id);
  };

  const answersText = () => {
    const lines = [`Sama Onboarding Journey · answers${user.name ? ` · ${user.name}` : ''}`, ''];
    SECTIONS.forEach((s) => {
      const qs = ALL_QUESTIONS.filter((q) => q.sec.id === s.id);
      if (!qs.length) return;
      lines.push(`Section ${s.n}: ${s.title}`);
      qs.forEach((q) => { lines.push(`Q: ${q.q}`, `A: ${(answers[q.id] || '').trim() || '(not answered yet)'}`, ''); });
    });
    return lines.join('\n');
  };
  const copyAnswers = async () => {
    try { await navigator.clipboard.writeText(answersText()); flash('Answers copied'); } catch (e) { flash('Could not copy. Try download instead.'); }
  };
  const downloadAnswers = () => {
    const blob = new Blob([answersText()], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `sama-onboarding-answers${user.name ? `-${user.name.replace(/\s+/g, '-').toLowerCase()}` : ''}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  useEffect(() => { document.title = 'Onboarding · The Second Life of a Laptop · Sama'; }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setPanel(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const endDay = view.startsWith('end-') ? DAYS[Number(view.slice(4)) - 1] : null;

  /* ---------- sidebar index ---------- */
  const Index = (
    <nav className="ob-index" aria-label="Journey sections">
      <button type="button" className={`ob-index-item ob-index-intro${view === 'intro' ? ' is-on' : ''}`} onClick={() => go('intro')}>How to use this guide</button>
      {DAYS.map((d) => (
        <div key={d.id} className="ob-index-day">
          <span className="ob-index-dayh">Day {d.n} · {d.title}</span>
          {SECTIONS.filter((s) => s.day === d.n).map((s) => (
            <button key={s.id} type="button" className={`ob-index-item${view === s.id ? ' is-on' : ''}${done[s.id] ? ' is-done' : ''}`} onClick={() => go(s.id)}>
              <span className="ob-index-n">{done[s.id] ? <Check size={12} /> : s.n}</span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="ob">
      {/* top bar */}
      <header className="ob-bar">
        <button type="button" className="ob-iconbtn ob-only-mobile" onClick={() => setPanel(panel === 'menu' ? null : 'menu')} aria-label="Open sections"><Menu size={18} /></button>
        <button type="button" className="ob-brand" onClick={() => go('intro')}>
          <img src="/img/logo.png" alt="Sama" />
          <span className="ob-brand-tag">Onboarding</span>
        </button>
        <div className="ob-bar-prog" aria-label={`${doneCount} of ${SECTIONS.length} sections done`}>
          <span>{doneCount}/{SECTIONS.length} sections</span>
          <i><em style={{ width: `${(doneCount / SECTIONS.length) * 100}%` }} /></i>
        </div>
        <div className="ob-bar-acts">
          <button type="button" className="ob-btn ob-btn--soft" onClick={() => setPanel('answers')}><MessageCircle size={15} /> <span className="ob-hide-sm">My answers</span> <b>{answered}/{ALL_QUESTIONS.length}</b></button>
          {isAdmin && <button type="button" className="ob-btn ob-btn--soft" onClick={() => setPanel('owner')}><ClipboardList size={15} /> <span className="ob-hide-sm">Owner checklist</span></button>}
        </div>
      </header>

      {/* laptop journey strip */}
      <div className="ob-journey">
        <div className="ob-journey-in">
          <Tracker reached={reached} current={sec ? stopIndex(sec.stop) : -1} />
          <p className="ob-status-line"><Laptop size={15} aria-hidden="true" /> <b>Laptop status:</b> {lastDone ? lastDone.status : SECTIONS[0].status}</p>
        </div>
      </div>

      <div className="ob-layout">
        <aside className="ob-side">{Index}</aside>

        <main className="ob-main" ref={mainRef}>
          {view === 'intro' && (
            <article className="ob-intro">
              <span className="ob-eyebrow">Your first two days at Sama</span>
              <h1>The Second Life <em>of a Laptop</em></h1>
              <p className="ob-tagline">{TAGLINE}</p>
              <p className="ob-lead">Over your first two days, you will follow one laptop from a corporate desk to a woman entrepreneur’s village centre, and meet every Sama team that moves it along the way.</p>
              <p>Every laptop at Sama lives two lives. Its first life is in a company office. Its second life begins when Sama brings it home, refurbishes it, and hands it to someone who will do the most with it. Your journey through Sama follows that same path.</p>

              <div className="ob-days">
                {DAYS.map((d) => (
                  <button key={d.id} type="button" className="ob-day-card" onClick={() => go(SECTIONS.find((s) => s.day === d.n).id)}>
                    <span className="ob-day-n">Day {d.n}</span>
                    <h3>{d.title}</h3>
                    <p>{d.sections.replace(/^Sections /, 'Sections ')}</p>
                    <span className="ob-day-end"><Laptop size={14} /> {d.n === 1 ? 'Picked up, wiped, refurbished and ready' : 'In the hands of a student, a family or a Sama Saathi'}</span>
                  </button>
                ))}
              </div>

              <h2 className="ob-h2">How to read this guide</h2>
              <div className="ob-key">
                <div><span className="ob-key-sw ob-key-sw--green" /><p><b>Green box:</b> a new joinee task. A Think question or a Do activity for you.</p></div>
                <div><span className="ob-key-sw ob-key-sw--blue" /><p><b>Blue box:</b> a day banner, where Day 1 and Day 2 begin and end.</p></div>
                <div><span className="ob-key-ic"><Video size={15} /></span><p><b>Video:</b> a short clip recorded by the team.</p></div>
                <div><span className="ob-key-ic"><Laptop size={15} /></span><p><b>Laptop status:</b> where our laptop has reached at the end of each section.</p></div>
                <div><span className="ob-key-ic ob-key-ic--todo"><PenLine size={15} /></span><p><b>Dashed note:</b> details the Sama team still needs to add.</p></div>
              </div>
              <div className="ob-callout"><MessageCircle size={16} aria-hidden="true" /><p>Every green box is yours to answer. There are no right or wrong answers; we want your fresh perspective. Your answers save as you type, all in one place under <b>My answers</b>. We will read them together at the end of Day 2.</p></div>
              <button type="button" className="ob-btn ob-btn--primary ob-start" onClick={() => go(SECTIONS[0].id)}>Start Day 1 <ChevronRight size={16} /></button>
            </article>
          )}

          {sec && (
            <article className="ob-section" key={sec.id}>
              {(sec.n === 1 || sec.n === 9) && (() => {
                const d = DAYS[sec.day - 1];
                return (
                  <div className="ob-daybanner">
                    <span>Day {d.n} · {d.title}</span>
                    <p>{d.sections}</p>
                    <p><b>{d.end}</b></p>
                  </div>
                );
              })()}
              <div className="ob-sec-head">
                <span className="ob-eyebrow">Day {sec.day} · Section {sec.n}{sec.milestone ? ' · Milestone' : ''}</span>
                <h1>{sec.title}</h1>
                <div className="ob-meta">
                  <span><Clock size={14} /> About {sec.time}</span>
                  {sec.blocks.some((b) => b.type === 'video' || b.video) && <span><Video size={14} /> {sec.blocks.filter((b) => b.type === 'video' || b.video).length} video{sec.blocks.filter((b) => b.type === 'video' || b.video).length > 1 ? 's' : ''}</span>}
                  {sec.blocks.some((b) => b.type === 'task' || b.type === 'hunt') && <span className="ob-meta-task"><MessageCircle size={14} /> Task inside</span>}
                </div>
                <p className="ob-lead">{sec.intro}</p>
              </div>

              {sec.blocks.map((b, i) => (
                <Block key={i} b={b} answers={answers} setAnswer={setAnswer} roleInfo={roleInfo} setRoleInfo={setRoleInfo} canEdit={isAdmin} />
              ))}

              <div className={`ob-status${done[sec.id] ? ' is-done' : ''}`}>
                <span className="ob-status-ic"><Laptop size={18} /></span>
                <div>
                  <span className="ob-kicker">Laptop status</span>
                  <p>{sec.status}</p>
                </div>
              </div>

              <div className="ob-nav">
                <button type="button" className="ob-btn ob-btn--ghost" onClick={() => go(idx > 0 ? SECTIONS[idx - 1].id : 'intro')}><ChevronLeft size={16} /> Back</button>
                {done[sec.id] ? (
                  <button type="button" className="ob-btn ob-btn--primary" onClick={() => (sec.n === 8 || sec.n === 13 ? go(`end-${sec.day}`) : go(SECTIONS[idx + 1].id))}>
                    <CheckCircle2 size={16} /> Done · {sec.n === 13 ? 'Finish' : 'Next'} <ChevronRight size={16} />
                  </button>
                ) : (
                  <button type="button" className="ob-btn ob-btn--primary" onClick={completeAndNext}>
                    Move the laptop forward <ChevronRight size={16} />
                  </button>
                )}
              </div>
            </article>
          )}

          {endDay && (
            <article className="ob-end">
              <div className="ob-daybanner ob-daybanner--end">
                <span>{endDay.closer.title}</span>
                <div className="ob-end-laptop"><Laptop size={40} /></div>
                <p className="ob-end-text">{endDay.closer.text}</p>
                {endDay.n === 2 && <p className="ob-tagline">{TAGLINE}</p>}
              </div>
              {endDay.n === 1 ? (
                <div className="ob-nav ob-nav--center">
                  <button type="button" className="ob-btn ob-btn--primary" onClick={() => go(SECTIONS.find((s) => s.day === 2).id)}>Start Day 2 <ChevronRight size={16} /></button>
                </div>
              ) : (
                <>
                  <div className="ob-callout"><Users size={16} aria-hidden="true" /><p>Bring your answers to the end-of-Day-2 conversation. You have answered <b>{answered} of {ALL_QUESTIONS.length}</b> questions.</p></div>
                  <div className="ob-nav ob-nav--center">
                    <button type="button" className="ob-btn ob-btn--primary" onClick={() => setPanel('answers')}><MessageCircle size={16} /> Review my answers</button>
                    <button type="button" className="ob-btn ob-btn--ghost" onClick={downloadAnswers}><Download size={16} /> Download</button>
                  </div>
                </>
              )}
            </article>
          )}

          <p className="ob-sources">{SOURCES}</p>
        </main>
      </div>

      {/* drawers */}
      {panel && <div className="ob-scrim" onClick={() => setPanel(null)} aria-hidden="true" />}
      {panel === 'menu' && <div className="ob-drawer ob-drawer--left" role="dialog" aria-label="Sections"><div className="ob-drawer-head"><h2>Your journey</h2><button type="button" className="ob-iconbtn" onClick={() => setPanel(null)} aria-label="Close"><X size={18} /></button></div>{Index}</div>}
      {panel === 'answers' && (
        <div className="ob-drawer" role="dialog" aria-label="My answers">
          <div className="ob-drawer-head">
            <h2>My answers <small>{answered} of {ALL_QUESTIONS.length}</small></h2>
            <button type="button" className="ob-iconbtn" onClick={() => setPanel(null)} aria-label="Close"><X size={18} /></button>
          </div>
          <p className="ob-source">Saved in this browser as you type. Share them at the end of Day 2.</p>
          <div className="ob-drawer-acts">
            <button type="button" className="ob-btn ob-btn--soft" onClick={copyAnswers}><Copy size={15} /> Copy all</button>
            <button type="button" className="ob-btn ob-btn--soft" onClick={downloadAnswers}><Download size={15} /> Download .txt</button>
          </div>
          <div className="ob-answers">
            {SECTIONS.filter((s) => ALL_QUESTIONS.some((q) => q.sec.id === s.id)).map((s) => (
              <div key={s.id} className="ob-answers-sec">
                <button type="button" className="ob-answers-h" onClick={() => go(s.id)}>Section {s.n} · {s.title} <ChevronRight size={14} /></button>
                {ALL_QUESTIONS.filter((q) => q.sec.id === s.id).map((q) => (
                  <div key={q.id} className="ob-answer">
                    <p className="ob-answer-q">{q.q}</p>
                    {(answers[q.id] || '').trim() ? <p className="ob-answer-a">{answers[q.id]}</p> : <p className="ob-answer-a is-empty">Not answered yet</p>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {panel === 'owner' && isAdmin && (
        <div className="ob-drawer ob-drawer--wide" role="dialog" aria-label="Onboarding owner checklist">
          <div className="ob-drawer-head">
            <h2>For the onboarding owner</h2>
            <button type="button" className="ob-iconbtn" onClick={() => setPanel(null)} aria-label="Close"><X size={18} /></button>
          </div>
          <p className="ob-source">The guide is ready to use once these videos and inputs are in place. Tick items as they come in (saved in this browser).</p>
          <h3 className="ob-drawer-h3">Notes and text</h3>
          <ul className="ob-owner">
            {OWNER_CHECKLIST.map(([id, label, s]) => (
              <li key={id}>
                <label className="ob-tick">
                  <input type="checkbox" checked={!!owner[id]} onChange={(e) => setKey('owner', { ...owner, [id]: e.target.checked })} />
                  <span>{label} <small>Section {s}</small></span>
                </label>
              </li>
            ))}
          </ul>
          <h3 className="ob-drawer-h3">Video briefs for the team <small>Shot on a phone is fine.</small></h3>
          <div className="ob-table-wrap"><table className="ob-table ob-table--briefs">
            <thead><tr><th>Video</th><th>Sec.</th><th>Recorded by</th><th>What it must show</th><th>Status</th></tr></thead>
            <tbody>{Object.entries(VIDEOS).map(([id, v]) => (
              <tr key={id}><td><b>{v.title}</b></td><td>{v.section}</td><td>{v.by}</td><td>{v.brief}</td><td>{v.url ? <span className="ob-pill ob-pill--ok">Linked</span> : <span className="ob-pill ob-pill--wait">Needed</span>}</td></tr>
            ))}</tbody>
          </table></div>
          <p className="ob-source">To add a video, paste its link into <code>url</code> in <code>src/Pages/Onboarding/onboardingData.js</code>.</p>
        </div>
      )}
      {toast && <div className="ob-toast" role="status">{toast}</div>}
    </div>
  );
}
