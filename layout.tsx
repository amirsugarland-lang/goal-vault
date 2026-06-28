'use client'
import './globals.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Vault, BarChart3, Bot, Trophy,
  Bell, Plus, Zap, Settings, ChevronRight
} from 'lucide-react'
import { totalSaved, totalXP, fmt } from '@/lib/data'

const NAV = [
  { href: '/',             icon: LayoutDashboard, label: 'Dashboard'    },
  { href: '/vaults',       icon: Vault,           label: 'Vaults'       },
  { href: '/analytics',    icon: BarChart3,        label: 'Analytics'    },
  { href: '/coach',        icon: Bot,             label: 'AI Coach'     },
  { href: '/achievements', icon: Trophy,          label: 'Achievements' },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>GoalVault — Personal Savings OS</title>
        <meta name="description" content="Save toward every goal. All in one place." />
      </head>
      <body>
        {/* Ambient background orbs */}
        <div className="orb" style={{ width: 700, height: 700, background: 'radial-gradient(circle, rgba(59,130,246,0.12), transparent)', top: -200, left: -200 }} />
        <div className="orb" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(139,92,246,0.08), transparent)', bottom: -100, right: 200 }} />
        <div className="orb" style={{ width: 400, height: 400, background: 'radial-gradient(circle, rgba(16,185,129,0.06), transparent)', top: '40%', right: -100 }} />

        <div className="relative z-10 flex min-h-screen">
          {/* ── SIDEBAR ── */}
          <aside style={{ width: 240, flexShrink: 0 }} className="flex flex-col border-r" style2={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(255,255,255,0.015)' }}>
            <SidebarInner />
          </aside>

          {/* ── CONTENT ── */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto p-7">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}

function SidebarInner() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-screen" style={{ borderRight: '1px solid rgba(255,255,255,0.06)', background: 'rgba(8,11,20,0.8)' }}>
      {/* Logo */}
      <div className="px-5 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center glow-blue" style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)' }}>
            <Zap size={16} color="white" fill="white" />
          </div>
          <div>
            <div className="font-semibold text-white" style={{ fontSize: 15, letterSpacing: '-0.01em' }}>GoalVault</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Savings OS</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.25)', paddingLeft: 12, marginBottom: 8 }}>MENU</div>
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} className={`nav-item ${active ? 'active' : ''}`}>
              <Icon size={15} />
              <span>{label}</span>
              {active && <ChevronRight size={12} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
            </Link>
          )
        })}
      </nav>

      {/* Quick deposit */}
      <div className="px-3 pb-3">
        <Link href="/deposit" className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium text-white text-sm transition-all hover:opacity-90 active:scale-95" style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', fontSize: 13 }}>
          <Plus size={14} />
          Quick Deposit
        </Link>
      </div>

      {/* User profile */}
      <div className="px-3 pb-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12 }}>
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white" style={{ background: 'linear-gradient(135deg, #7c3aed, #a855f7)' }}>
            A
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate" style={{ fontSize: 13 }}>Alex Rivera</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>Level 7 · {totalXP.toLocaleString()} XP</div>
          </div>
          <Settings size={13} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
        </div>
      </div>
    </div>
  )
}

function TopBar() {
  return (
    <header className="flex items-center justify-between px-7 h-14 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(8,11,20,0.6)', backdropFilter: 'blur(12px)' }}>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', fontVariantNumeric: 'tabular-nums' }}>
        {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
      </div>
      <div className="flex items-center gap-3">
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
          Total saved: <span className="text-white font-semibold">{fmt(totalSaved)}</span>
        </div>
        <button className="w-8 h-8 rounded-lg flex items-center justify-center relative transition-colors" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Bell size={13} style={{ color: 'rgba(255,255,255,0.55)' }} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
        </button>
      </div>
    </header>
  )
}
