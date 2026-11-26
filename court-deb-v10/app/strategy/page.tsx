'use client';

import {
  ShieldAlert,
  Target,
  BookOpen,
  Briefcase,
  AlertTriangle,
  Scale,
  EyeOff,
  Crosshair,
  MessageSquare,
  UserX,
  Shuffle,
  ChevronDown,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const TACTICS = [
  {
    id: 'papering',
    title: 'Papering the File',
    icon: Briefcase,
    color: '#3b82f6',
    definition: 'Suddenly receiving negative performance reviews, write-ups, or PIPs (Performance Improvement Plans) for trivial or subjective reasons after years of positive reviews.',
    example: 'You have received "Exceeds Expectations" for 5 years. A new, younger manager takes over, and within two months, you receive a written warning for being 5 minutes late to a Zoom call, or for a minor formatting error in a report that peers make regularly without consequence.',
    implementation: [
      'Locate and save ALL past positive performance reviews and bonus letters immediately.',
      'Log an incident for the new write-up. In the "Personal Impact" section, note how peers who make the same mistake are treated.',
      'Upload the write-up document to the Evidence section, tagging it as "Disciplinary Action".',
      'Politely rebut the write-up in writing (via email) sticking strictly to facts, and BCC your personal email (if company policy permits, otherwise print it).'
    ]
  },
  {
    id: 'freeze',
    title: 'Constructive Discharge (The Freeze Out)',
    icon: EyeOff,
    color: '#8b5cf6',
    definition: 'Making your working conditions so intolerable that a "reasonable person" in your position would feel forced to quit. This prevents them from having to formally fire you and pay severance.',
    example: 'Your primary client accounts are suddenly redistributed to younger colleagues "for development purposes." You are left with administrative busywork, excluded from strategic meetings, and your manager stops responding to your 1-on-1 requests.',
    implementation: [
      'Do NOT quit. Quitting voluntarily severely limits your legal remedies.',
      'Log every single denied meeting request or ignored email as a separate incident.',
      'Log when your duties are removed. Quote the exact reason given by management.',
      'In the Evidence tab, upload the org chart or client roster before and after the changes.'
    ]
  },
  {
    id: 'metrics',
    title: 'Impossible Metrics (Setup to Fail)',
    icon: Crosshair,
    color: '#ef4444',
    definition: 'Assigning unachievable goals, impossibly short deadlines, or a massive increase in workload without additional support, designed to ensure you fail so they have "cause" for termination.',
    example: 'You are placed on a 30-day PIP requiring a 50% increase in sales, while your territory is simultaneously cut in half. No other team member is held to this standard.',
    implementation: [
      'Ask for clarification on the metrics in writing. E.g., "Could you provide the historical data showing this metric has been achieved in a 30-day window before?"',
      'Log the PIP as an incident. Check the "Are you facing impossible metrics?" Smart Prompt.',
      'Document your daily efforts to achieve the goal to prove you are not "quiet quitting".',
      'Upload the PIP to the Evidence tab.'
    ]
  },
  {
    id: 'coded',
    title: 'Coded Ageist Language',
    icon: MessageSquare,
    color: '#f59e0b',
    definition: 'Using "dog-whistle" terms that don\'t explicitly mention age but are widely understood by employment lawyers and juries to be proxies for age discrimination.',
    example: 'Management tells you that you "lack energy," are "not a culture fit," are "inflexible," "resistant to change," "stuck in your ways," or "overqualified" for a lateral move. They talk constantly about needing "fresh blood" or "digital natives."',
    implementation: [
      'Log the incident IMMEDIATELY while the exact quote is fresh in your mind.',
      'Use quotation marks in your incident description to denote exactly what was said.',
      'List all witnesses present in the room when the comment was made.',
      'Do not react emotionally in the moment. Just write it down.'
    ]
  },
  {
    id: 'exclusion',
    title: 'Exclusion & Information Withholding',
    icon: UserX,
    color: '#10b981',
    definition: '"Accidentally" leaving you off critical emails, calendar invites, or client meetings, leading to inevitable mistakes on your end because you lacked the necessary context.',
    example: 'A mandatory policy update is emailed to your entire department, but your name is mysteriously missing from the distribution list. When you fail to follow the new policy, you are formally reprimanded.',
    implementation: [
      'When you discover the exclusion, email the sender: "I noticed I was left off the distribution for this update. Please ensure I am included going forward so I can comply."',
      'Log the exclusion as an incident. Save a PDF of the email thread where you discovered you were excluded.',
      'Track these. One exclusion is an accident; three is a documented pattern of sabotage.'
    ]
  },
  {
    id: 'bait',
    title: 'The "Bait and Switch" Reorg',
    icon: Shuffle,
    color: '#ec4899',
    definition: 'Eliminating your position "due to budget cuts" or a "reorganization," only to rehire a younger person under a slightly different job title doing the exact same work.',
    example: 'Your title of "Senior Director of Operations" is eliminated. Two weeks later, a 30-year-old is hired as "Operations Lead" and assumes 90% of your former responsibilities.',
    implementation: [
      'If you are terminated in a reorg, ask for the new organizational chart and the specific business rationale.',
      'Keep track of the company\'s hiring board (LinkedIn, website) after your departure.',
      'If they hire a younger replacement, save the new job description as a PDF. Your attorney will use this to prove the "reorg" was pretextual.'
    ]
  }
];

export default function StrategyPage() {
  const [expandedId, setExpandedId] = useState<string | null>(TACTICS[0].id);

  return (
    <div>
      <div className="page-header animate-in">
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>
          Litigation Playbook
        </div>
        <h1 className="page-title font-display">Tactics &amp; Strategy</h1>
        <p className="page-subtitle">Exhaustive guide to identifying and documenting insidious employer tactics.</p>
      </div>

      <div className="flex-responsive" style={{ gap: 32 }}>
        {/* Main Content */}
        <div style={{ flex: 1 }}>
          <div className="animate-in animate-in-delay-1" style={{ marginBottom: 32 }}>
            <h2 className="font-display" style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
              The Employer Playbook
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Banks and large corporations rarely fire older employees outright. Instead, they use insidious tactics to create a paper trail that justifies termination, or they make the environment so hostile that the employee quits voluntarily. 
              <br/><br/>
              <strong>To maximize your settlement, you must recognize these tactics as they happen and document them with forensic precision.</strong>
            </p>
          </div>

          <div className="animate-in animate-in-delay-2" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {TACTICS.map((tactic) => {
              const isExpanded = expandedId === tactic.id;
              const Icon = tactic.icon;
              
              return (
                <div 
                  key={tactic.id} 
                  className="glass-card" 
                  style={{ 
                    overflow: 'hidden', 
                    transition: 'all 0.3s ease',
                    borderColor: isExpanded ? tactic.color : 'var(--border)'
                  }}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : tactic.id)}
                    style={{
                      width: '100%',
                      background: isExpanded ? 'rgba(255,255,255,0.02)' : 'transparent',
                      border: 'none',
                      padding: '20px 24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <div style={{ background: `${tactic.color}15`, padding: 10, borderRadius: 10 }}>
                        <Icon size={20} color={tactic.color} />
                      </div>
                      <h3 className="font-display" style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-primary)' }}>
                        {tactic.title}
                      </h3>
                    </div>
                    <ChevronDown 
                      size={20} 
                      color="var(--text-muted)" 
                      style={{ 
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease'
                      }} 
                    />
                  </button>
                  
                  {isExpanded && (
                    <div style={{ padding: '0 24px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                      <div style={{ marginTop: 20, marginBottom: 24 }}>
                        <h4 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '1px', color: tactic.color, marginBottom: 8, fontWeight: 700 }}>
                          The Tactic
                        </h4>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{tactic.definition}</p>
                      </div>
                      
                      <div style={{ marginBottom: 24, padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 8, borderLeft: `3px solid ${tactic.color}` }}>
                        <h4 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-primary)', marginBottom: 8, fontWeight: 700 }}>
                          Real-World Example
                        </h4>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontStyle: 'italic' }}>"{tactic.example}"</p>
                      </div>

                      <div>
                        <h4 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--gold)', marginBottom: 12, fontWeight: 700 }}>
                          How to Implement &amp; Document
                        </h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                          {tactic.implementation.map((step, idx) => (
                            <li key={idx} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                              <div style={{ width: 24, height: 24, borderRadius: 12, background: 'var(--gold-dim)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                                {idx + 1}
                              </div>
                              <span style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: 14 }}>
                                {step}
                              </span>
                            </li>
                          ))}
                        </ul>
                        
                        <div style={{ marginTop: 24 }}>
                          <Link href="/incidents/new" className="btn btn-primary btn-sm">
                            <ArrowRight size={14} /> Act Now: Log an Incident
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ flexBasis: 320, flexShrink: 0 }}>
          <div className="glass-card animate-in animate-in-delay-3" style={{ padding: 24, position: 'sticky', top: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <Scale size={20} color="var(--gold)" />
              <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>Arizona Law (AEPA)</h3>
            </div>
            
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
              Arizona is strictly an <strong>at-will</strong> employment state. They can fire you for no reason. You must prove they fired you for an <em>illegal</em> reason.
            </p>
            
            <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', color: 'var(--danger)', fontWeight: 600, fontSize: 13, marginBottom: 8 }}>
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                The Ticking Clock
              </div>
              <ul style={{ color: '#fca5a5', fontSize: 12, paddingLeft: 24, margin: 0, lineHeight: 1.5 }}>
                <li style={{ marginBottom: 4 }}><strong>180 Days:</strong> File state charge with ACRD.</li>
                <li><strong>300 Days:</strong> File federal charge with EEOC.</li>
              </ul>
              <div style={{ marginTop: 8, fontSize: 11, color: '#fca5a5', opacity: 0.8 }}>
                The clock starts on the date the discriminatory act occurred, NOT the date of your termination.
              </div>
            </div>

            <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>
              Maximum Return Strategy
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                'Demand Front Pay (future lost earnings) if reinstatement is impossible.',
                'Use Emotional Distress damages (tax-free in some physical injury cases) as negotiation leverage.',
                'Organize your evidence in this app to save thousands in attorney hourly review fees.'
              ].map((tip, i) => (
                <li key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <ShieldAlert size={14} color="var(--info)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
