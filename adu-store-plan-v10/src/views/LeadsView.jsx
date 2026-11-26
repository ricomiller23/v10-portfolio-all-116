import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Award, Flame, ChevronRight, Plus } from 'lucide-react';
import { HOMEOWNER_SEGMENTS, PARTNER_SEGMENTS } from '../data/segments';

export default function LeadsView({ leads, onSelectLead, onOpenQuiz }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [segmentFilter, setSegmentFilter] = useState('all');

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lead.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          lead.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === 'all' || lead.type === typeFilter;
    const matchesSegment = segmentFilter === 'all' || lead.segment === segmentFilter;

    return matchesSearch && matchesType && matchesSegment;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Leads Directory</h2>
          <p className="text-xs text-slate-500">Filter, inspect, and manage California homeowner & partner pipelines.</p>
        </div>

        <button
          onClick={onOpenQuiz}
          className="bg-amberbrand hover:bg-amberbrand/90 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center space-x-2 shadow-md transition-all active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>New Lead via Feasibility Quiz</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, city, or email..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blueprint-500 focus:outline-none"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2.5 w-full md:w-auto text-xs">
          <select
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 font-semibold text-slate-700"
          >
            <option value="all">All Lead Types</option>
            <option value="homeowner">Homeowners</option>
            <option value="partner">Partners / Contractors</option>
          </select>

          <select
            value={segmentFilter}
            onChange={e => setSegmentFilter(e.target.value)}
            className="border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 font-semibold text-slate-700"
          >
            <option value="all">All Segments</option>
            <option value="H1">H1: Rental Investor</option>
            <option value="H2">H2: Multigenerational</option>
            <option value="H7">H7: Unpermitted Unit</option>
            <option value="H8">H8: Multi-Unit Developer</option>
            <option value="P2">P2: General Contractor</option>
          </select>
        </div>

      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Lead / Contact</th>
                <th className="p-3.5">Jurisdiction</th>
                <th className="p-3.5">Segment</th>
                <th className="p-3.5">Stage</th>
                <th className="p-3.5">Score</th>
                <th className="p-3.5">Consent State</th>
                <th className="p-3.5 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLeads.map((lead) => {
                const segObj = HOMEOWNER_SEGMENTS[lead.segment] || PARTNER_SEGMENTS[lead.segment] || { name: lead.segment };
                const isHot = lead.score >= 80;

                return (
                  <tr
                    key={lead.id}
                    onClick={() => onSelectLead(lead)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="p-3.5 font-bold text-slate-900">
                      <div className="flex items-center space-x-2">
                        <span>{lead.name}</span>
                        {isHot && <Flame className="w-3.5 h-3.5 text-amberbrand inline" />}
                      </div>
                      <div className="text-[10px] text-slate-500 font-normal">{lead.email} · {lead.phone}</div>
                    </td>

                    <td className="p-3.5 text-slate-700">
                      <div>{lead.city}</div>
                      {lead.ab1033Eligible && (
                        <span className="text-[9px] bg-garden/10 text-garden font-bold px-1.5 py-0.5 rounded inline-flex items-center space-x-0.5 mt-0.5">
                          <Award className="w-2.5 h-2.5" />
                          <span>AB 1033 CONDO</span>
                        </span>
                      )}
                    </td>

                    <td className="p-3.5">
                      <span className="font-mono bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-700 block w-fit">
                        {lead.segment}
                      </span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">{segObj.name}</span>
                    </td>

                    <td className="p-3.5 font-semibold text-blueprint-600">
                      {lead.stage}
                    </td>

                    <td className="p-3.5">
                      <div className="flex items-center space-x-1.5">
                        <span className={`font-display font-bold text-sm ${isHot ? 'text-amberbrand' : 'text-slate-700'}`}>
                          {lead.score}
                        </span>
                        <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${isHot ? 'bg-amberbrand' : 'bg-blueprint-500'}`}
                            style={{ width: `${lead.score}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="p-3.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        lead.consent?.phoneOptIn ? 'bg-garden/10 text-garden' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {lead.consent?.phoneOptIn ? 'Call + Email OK' : 'Email Only'}
                      </span>
                    </td>

                    <td className="p-3.5 text-right">
                      <button className="text-slate-400 hover:text-slate-700">
                        <ChevronRight className="w-5 h-5 inline" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
