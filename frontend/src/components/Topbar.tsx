'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import {
  Search,
  Bell,
  Menu,
  X,
  ChevronDown,
  FileText,
  BarChart2,
  Layers,
  HelpCircle,
  Settings,
  User,
  LogOut,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const navItems = [
  { label: 'Submit Content', href: '/', icon: FileText },
  { label: 'Analysis Results', href: '/analysis-results', icon: BarChart2 },
  { label: 'Claim Detail', href: '/claim-detail', icon: Layers },
  { label: 'History', href: '/history', icon: BookOpen },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 'notif-1', title: 'Analysis complete', body: 'Your GPT-4 submission has been analyzed — 3 claims flagged.', time: '2m ago', unread: true },
    { id: 'notif-2', title: 'High-risk content detected', body: 'Submission #TL-2847 contains 6 hallucinated claims.', time: '18m ago', unread: true },
    { id: 'notif-3', title: 'Export ready', body: 'Your PDF report for submission #TL-2841 is ready to download.', time: '1h ago', unread: false },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <AppLogo size={32} />
            <span className="font-extrabold text-lg tracking-tight text-foreground hidden sm:block">
              HalluciCheck
            </span>
          </div>
          <div className="hidden md:flex items-center gap-1 ml-2">
            <span className="text-xs font-medium bg-primary text-white shadow-md px-2 py-0.5 rounded-full border border-primary/20">
              Beta
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems?.map((item) => {
            const isActive = pathname === item?.href;
            const Icon = item?.icon;
            return (
              <Link
                key={`nav-${item?.href}`}
                href={item?.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                  isActive
                    ? 'hover:border-primary hover:shadow-md text-primary' :'text-muted-foreground hover:text-foreground hover:bg-secondary'
                }`}
              >
                <Icon size={15} />
                {item?.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-secondary text-muted-foreground text-sm hover:border-primary/40 transition-all duration-150">
            <Search size={14} />
            <span className="hidden lg:inline">Search submissions...</span>
            <kbd className="hidden lg:inline text-xs bg-card border border-border rounded px-1 py-0.5 font-mono">⌘K</kbd>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setNotifOpen(!notifOpen); setUserMenuOpen(false); }}
              className="relative p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-all duration-150"
            >
              <Bell
                size={18}
                className="hover:animate-pulse"
              />
              <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-500 animate-ping"></span>

              <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 card-elevated-md fade-in z-50">
                <div className="p-3 border-b border-border flex items-center justify-between">
                  <span className="text-sm font-600 text-foreground">Notifications</span>
                  <button className="text-xs text-primary hover:underline">Mark all read</button>
                </div>
                {notifications?.map((n) => (
                  <div key={n?.id} className={`p-3 border-b border-border last:border-0 hover:bg-secondary/50 cursor-pointer transition-colors ${n?.unread ? 'bg-primary/5' : ''}`}>
                    <div className="flex items-start gap-2">
                      {n?.unread && <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                      {!n?.unread && <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-transparent shrink-0" />}
                      <div>
                        <p className="text-sm font-medium text-foreground">{n?.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n?.body}</p>
                        <p className="text-xs text-muted-foreground/70 mt-1">{n?.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => { setUserMenuOpen(!userMenuOpen); setNotifOpen(false); }}
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-secondary transition-all duration-150"
            >
              <div className="w-7 h-7 rounded-full gradient-primary-bg flex items-center justify-center text-white text-xs font-bold">
                MR
              </div>
              <span className="hidden lg:block text-sm font-medium text-foreground">Marcus R.</span>
              <ChevronDown size={14} className="text-muted-foreground hidden lg:block" />
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 card-elevated-md fade-in z-50">
                <div className="p-3 border-b border-border">
                  <p className="text-sm font-semibold text-foreground">Marcus Reyes</p>
                  <p className="text-xs text-muted-foreground">m.reyes@stanford.edu</p>
                </div>
                {[
                  { icon: User, label: 'Profile' },
                  { icon: BookOpen, label: 'My Submissions' },
                  { icon: Sparkles, label: 'Upgrade to Pro' },
                  { icon: Settings, label: 'Settings' },
                  { icon: HelpCircle, label: 'Help & Docs' },
                ]?.map((item) => (
                  <button key={`user-menu-${item?.label}`} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-foreground hover:bg-secondary transition-colors">
                    <item.icon size={15} className="text-muted-foreground" />
                    {item?.label}
                  </button>
                ))}
                <div className="border-t border-border mt-1">
                  <button className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-accent hover:bg-accent/5 transition-colors">
                    <LogOut size={15} />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-all"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card fade-in">
          <nav className="p-3 flex flex-col gap-1">
            {navItems?.map((item) => {
              const isActive = pathname === item?.href;
              const Icon = item?.icon;
              return (
                <Link
                  key={`mobile-nav-${item?.href}`}
                  href={item?.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary/10 text-primary' :'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <Icon size={16} />
                  {item?.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}