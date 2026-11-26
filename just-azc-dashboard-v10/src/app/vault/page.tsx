"use client";

import { useState } from "react";
import { Search, File, FileText, Download, Filter } from "lucide-react";

const DOCUMENTS = [
  { id: 1, name: "Just AZC Master SOP - Operations.pdf", category: "SOPs", date: "2026-04-20", size: "2.4 MB" },
  { id: 2, name: "Email Template - License Holders Intro.docx", category: "Email Templates", date: "2026-04-18", size: "145 KB" },
  { id: 3, name: "Compliance Proof - Q1 2026.pdf", category: "Compliance", date: "2026-04-15", size: "8.1 MB" },
  { id: 4, name: "Email Template - Ancillary Businesses.docx", category: "Email Templates", date: "2026-04-10", size: "132 KB" },
  { id: 5, name: "Just AZC SOP - Logistics & Pickup.pdf", category: "SOPs", date: "2026-04-05", size: "1.8 MB" },
  { id: 6, name: "Compliance Certificate - AZ State.pdf", category: "Compliance", date: "2026-03-28", size: "4.2 MB" },
];

const CATEGORIES = ["All", "SOPs", "Email Templates", "Compliance"];

export default function VaultPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredDocs = DOCUMENTS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || doc.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Document Vault</h1>
        <p className="text-[var(--muted-foreground)] mt-2">
          Exhaustive collection of Just AZC SOPs, email templates, and compliance proofs.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <div className="relative max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
          <input
            type="text"
            placeholder="Search documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--card)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] text-sm shadow-sm transition-shadow"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-[var(--primary)] text-white shadow-md"
                  : "bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="px-6 py-4 font-medium">Name</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Date Modified</th>
                <th className="px-6 py-4 font-medium">Size</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {filteredDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-[var(--muted)]/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-medium">
                      {doc.name.endsWith(".pdf") ? (
                        <File className="w-5 h-5 text-red-400" />
                      ) : (
                        <FileText className="w-5 h-5 text-blue-400" />
                      )}
                      {doc.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 rounded-md text-xs font-medium bg-[var(--muted)] border border-[var(--border)]">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">{doc.date}</td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">{doc.size}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-[var(--muted-foreground)] hover:text-[var(--primary)] rounded-lg hover:bg-[var(--primary)]/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredDocs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--muted-foreground)]">
                    No documents found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
