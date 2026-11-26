"use Command";

import { Bell, Search, User } from "lucide-react";

export default function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex-1 max-w-md relative hidden md:block">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]" />
        <input
          type="text"
          placeholder="Global search..."
          className="w-full pl-9 pr-4 py-2 rounded-full bg-[var(--muted)] border-none focus:outline-none focus:ring-2 focus:ring-[var(--ring)] text-sm transition-shadow"
        />
      </div>
      
      <div className="flex items-center gap-4 ml-auto">
        <button className="p-2 text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors rounded-full hover:bg-[var(--muted)]">
          <Bell className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white cursor-pointer shadow-sm">
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
