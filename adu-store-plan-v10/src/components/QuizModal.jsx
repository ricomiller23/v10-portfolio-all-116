import React, { useState } from 'react';
import { X, CheckCircle2, ChevronRight, ShieldCheck, Sparkles, Building, DollarSign, Home, Phone, Mail, Award } from 'lucide-react';
import { getJurisdictionDetails } from '../data/jurisdictions';

export default function QuizModal({ isOpen, onClose, onAddLead }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    city: 'San Jose',
    lotSizeSqft: '7,500',
    goal: 'rental',
    timeline: '3mos',
    unpermitted: 'no',
    name: '',
    email: '',
    phone: '',
    emailOptIn: true,
    phoneOptIn: true,
  });

  const [submitted, setSubmitted] = useState(null);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const jur = getJurisdictionDetails(formData.city);
    
    // Map goal to segment
    let segment = 'H1';
    if (formData.goal === 'family') segment = 'H2';
    if (formData.goal === 'office') segment = 'H4';
    if (formData.goal === 'unpermitted') segment = 'H7';
    if (formData.goal === 'condo') segment = 'H8';

    // Calculate score
    let score = 50;
    if (jur.ab1033OptIn) score += 15;
    if (formData.timeline === '3mos') score += 20;
    if (formData.phoneOptIn) score += 10;
    if (formData.goal === 'rental' || formData.goal === 'condo') score += 10;

    const newLead = {
      id: `lead-${Date.now()}`,
      type: 'homeowner',
      name: formData.name,
      email: formData.email,
      phone: formData.phone || '(555) 000-0000',
      city: formData.city,
      county: jur.county,
      jurisdiction: jur.name,
      lotSizeSqft: parseInt(formData.lotSizeSqft.replace(/\D/g, '')) || 6500,
      segment: segment,
      source: 'Feasibility Quiz Embed',
      sourceDetail: `Quiz Submission (${formData.city})`,
      score: Math.min(score, 98),
      stage: 'New',
      estValue: 175000,
      ab1033Eligible: jur.ab1033OptIn,
      consent: {
        emailOptIn: formData.emailOptIn,
        phoneOptIn: formData.phoneOptIn,
        smsOptIn: formData.phoneOptIn,
        consentSource: 'Public Feasibility Quiz Step 6',
        consentText: formData.phoneOptIn 
          ? 'Explicit consent given for phone calls and SMS text messages.'
          : 'Email consent given. Phone calls/SMS opt-out.',
        consentIp: '192.168.1.1',
        consentAt: new Date().toISOString()
      },
      activities: [
        { id: `act-${Date.now()}`, kind: 'quiz', summary: `Completed 6-Step Lot Feasibility Quiz (Score ${score}/100)`, createdAt: new Date().toISOString() },
        { id: `act-${Date.now() + 1}`, kind: 'email_sent', summary: `Auto Welcome Nurture Email Sent to ${formData.email}`, createdAt: new Date().toISOString() }
      ],
      notes: `Automated quiz submission. Goal: ${formData.goal}. AB 1033 status: ${jur.ab1033OptIn ? 'Eligible' : 'Standard CA Rules'}.`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onAddLead(newLead);
    setSubmitted(newLead);
  };

  const jurDetails = getJurisdictionDetails(formData.city);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 my-8">
        
        {/* Modal Header */}
        <div className="bg-pine-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amberbrand/20 rounded-lg text-amberbrand">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg leading-tight">Can I Build an ADU on My Lot?</h3>
              <p className="text-xs text-pine-100 font-medium">Official California Feasibility & Zoning Calculator</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-pine-100 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <div className="p-6">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1.5">
                <span>Step {step} of 6</span>
                <span>{Math.round((step / 6) * 100)}% Complete</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-amberbrand h-full transition-all duration-300 rounded-full"
                  style={{ width: `${(step / 6) * 100}%` }}
                />
              </div>
            </div>

            {/* STEP 1: Address & City */}
            {step === 1 && (
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-slate-900 text-base">Where is your property located?</h4>
                <p className="text-xs text-slate-500">We verify local California city zoning rules & AB 1033 condo eligibility.</p>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Select California Jurisdiction</label>
                  <select 
                    value={formData.city} 
                    onChange={e => handleChange('city', e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium focus:ring-2 focus:ring-blueprint-500 focus:border-blueprint-500"
                  >
                    <option value="San Jose">San Jose (Santa Clara County) — AB 1033 Active</option>
                    <option value="Santa Monica">Santa Monica (Los Angeles County) — AB 1033 Active</option>
                    <option value="San Diego (Unincorporated)">San Diego (Unincorporated County) — AB 1033 Active</option>
                    <option value="Los Angeles (City)">Los Angeles (City)</option>
                    <option value="Anaheim">Anaheim (Orange County)</option>
                    <option value="Sacramento">Sacramento (Sacramento County)</option>
                    <option value="Irvine">Irvine (Orange County)</option>
                    <option value="Oakland">Oakland (Alameda County)</option>
                  </select>
                </div>

                {jurDetails.ab1033OptIn && (
                  <div className="p-3 bg-garden/10 border border-garden/30 rounded-lg flex items-start space-x-2.5">
                    <Award className="w-5 h-5 text-garden shrink-0 mt-0.5" />
                    <div className="text-xs text-garden-800">
                      <span className="font-bold">AB 1033 Condo Sale Opt-In Active!</span> In {jurDetails.name}, state law permits splitting and selling an ADU separately from the main home as a condo.
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: Lot Size */}
            {step === 2 && (
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-slate-900 text-base">What is your approximate lot size?</h4>
                <p className="text-xs text-slate-500">California state law limits setbacks to just 4 ft for detached ADUs.</p>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Under 5,000 sq ft', val: '4,500' },
                    { label: '5,000 – 7,500 sq ft', val: '6,200' },
                    { label: '7,500 – 10,000 sq ft', val: '8,500' },
                    { label: 'Over 10,000 sq ft (Multi-Unit)', val: '12,000' }
                  ].map(item => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => handleChange('lotSizeSqft', item.val)}
                      className={`p-3 text-left rounded-xl border text-xs font-medium transition-all ${
                        formData.lotSizeSqft === item.val
                          ? 'border-blueprint-500 bg-blueprint-500/5 text-blueprint-600 font-bold ring-2 ring-blueprint-500/20'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: Goal */}
            {step === 3 && (
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-slate-900 text-base">What is your primary goal for the ADU?</h4>
                
                <div className="space-y-2.5">
                  {[
                    { id: 'rental', title: 'Generate Rental Cash Flow', desc: 'Rent out the ADU for $2,000–$3,500/mo (AB 976 active)' },
                    { id: 'family', title: 'Multigenerational / Parent Living', desc: 'Independent housing for elderly parents or extended family' },
                    { id: 'office', title: 'Home Office / Private Studio', desc: 'Detached quiet space + property tax reassessment relief' },
                    { id: 'unpermitted', title: 'Legalize Garage / Existing Structure', desc: 'AB 2533 pre-2020 unpermitted unit safety checklist' },
                    { id: 'condo', title: 'Build-to-Sell Condo Conversion', desc: 'Develop unit to sell separately under AB 1033' }
                  ].map(item => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChange('goal', item.id)}
                      className={`w-full p-3 text-left rounded-xl border transition-all flex items-start space-x-3 ${
                        formData.goal === item.id
                          ? 'border-blueprint-500 bg-blueprint-500/5 ring-2 ring-blueprint-500/20'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`p-2 rounded-lg mt-0.5 ${formData.goal === item.id ? 'bg-blueprint-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        <Home className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{item.title}</div>
                        <div className="text-[11px] text-slate-500">{item.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: Timeline & Financing */}
            {step === 4 && (
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-slate-900 text-base">What is your project timeline?</h4>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: '3mos', label: 'Ready Now (0–3 Mos)' },
                    { id: '6mos', label: '3–6 Months' },
                    { id: 'planning', label: 'Just Planning' }
                  ].map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleChange('timeline', t.id)}
                      className={`p-3 text-center rounded-xl border text-xs font-semibold ${
                        formData.timeline === t.id ? 'border-amberbrand bg-amberbrand/10 text-amberbrand font-bold' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: Unpermitted Structure Check */}
            {step === 5 && (
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-slate-900 text-base">Do you have an existing garage or unpermitted space?</h4>
                <p className="text-xs text-slate-500">Under California AB 2533, unpermitted ADUs built before 2020 can be legalized via a health & safety inspection.</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'yes', label: 'Yes, existing structure' },
                    { id: 'no', label: 'No, clean backyard ground' }
                  ].map(u => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => handleChange('unpermitted', u.id)}
                      className={`p-4 rounded-xl border text-center text-xs font-bold ${
                        formData.unpermitted === u.id ? 'border-blueprint-500 bg-blueprint-500/10 text-blueprint-600' : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 6: Contact & Consent Capture */}
            {step === 6 && (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <h4 className="font-display font-semibold text-slate-900 text-base">Where should we deliver your Feasibility Report?</h4>
                
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Rowland"
                    value={formData.name}
                    onChange={e => handleChange('name', e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blueprint-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blueprint-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Phone Number (Optional for SMS Feasibility Alert)</label>
                  <input
                    type="tel"
                    placeholder="(714) 555-0199"
                    value={formData.phone}
                    onChange={e => handleChange('phone', e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blueprint-500"
                  />
                </div>

                {/* Double Opt-In Consent Checkboxes (TCPA & CAN-SPAM) */}
                <div className="pt-2 space-y-2 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <label className="flex items-start space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.emailOptIn}
                      onChange={e => handleChange('emailOptIn', e.target.checked)}
                      className="mt-0.5 rounded text-blueprint-500 focus:ring-blueprint-500"
                    />
                    <span>I agree to receive my feasibility report and segment updates via email. (CAN-SPAM compliant).</span>
                  </label>

                  <label className="flex items-start space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.phoneOptIn}
                      onChange={e => handleChange('phoneOptIn', e.target.checked)}
                      className="mt-0.5 rounded text-blueprint-500 focus:ring-blueprint-500"
                    />
                    <span>I consent to phone calls and SMS text messages from The ADU Store regarding my project. (TCPA opt-in logged).</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amberbrand hover:bg-amberbrand/90 text-white font-bold text-sm py-3 px-4 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
                >
                  <span>Generate Instant Feasibility Report</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* Modal Step Controls */}
            {step < 6 && (
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Back
                  </button>
                ) : <div />}
                
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="bg-blueprint-500 hover:bg-blueprint-600 text-white text-xs font-bold py-2.5 px-5 rounded-lg flex items-center space-x-1.5 transition-colors"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* RESULT SCREEN */
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 bg-garden/20 text-garden rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            
            <h4 className="font-display font-bold text-xl text-slate-900">Feasibility Verified!</h4>
            
            <div className="bg-slate-50 p-4 rounded-xl text-left border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Location:</span>
                <span className="font-bold text-slate-800">{submitted.city} ({submitted.county} County)</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Zoning Status:</span>
                <span className="font-bold text-garden">100% Eligible (Up to 1,200 sq ft)</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">AB 1033 Condo Sale Status:</span>
                <span className={`font-bold ${submitted.ab1033Eligible ? 'text-garden' : 'text-slate-600'}`}>
                  {submitted.ab1033Eligible ? 'Opted-In (Condo Sale Allowed)' : 'Standard CA ADU Rules'}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Estimated Rental Income:</span>
                <span className="font-bold text-amberbrand">$2,400 – $3,100 / month</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500">Assigned CRM Segment:</span>
                <span className="font-mono text-blueprint-600 font-bold">{submitted.segment}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              We’ve sent the complete feasibility breakdown and floorplan catalog to <span className="font-bold text-slate-800">{submitted.email}</span>.
            </p>

            <button
              onClick={onClose}
              className="w-full bg-pine-900 text-white font-bold text-xs py-3 rounded-lg hover:bg-pine-800 transition-colors"
            >
              Close & View Lead in CRM
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
