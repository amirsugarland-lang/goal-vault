'use client'
import Link from 'next/link'
import { VAULTS, TRANSACTIONS, MONTHLY_DATA, fmt, pct, statusMeta, totalSaved, totalTarget, monthlyRate, activeVaults } from '@/lib/data'
import { TrendingUp, Flame, Target, Zap, ArrowUpRight, ArrowDownRight, ChevronRight, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const overallPct = pct(totalSaved, totalTarget)

export default function DashboardPage() {
  const behindVaults = VAULTS.filter(v => v.status === 'behind')
  const aheadVaults  = VAULTS.filter(v => v.status === 'ahead')

  return (
    <div className="space-y-6 max-w-6xl mx-auto">

      {/* ── PAGE HEADER ── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white" style={{ letterSpacing: '-0.02em' }}>
            Good morning, Alex 👋
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
            You've saved <span style={{ color: '#93C5FD', fontWeight: 500 }}>{fmt(totalSaved)}</span> across {VAULTS.length} goals. Keep the momentum going.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: 'rgba(16,185,129,0.12)', color: '#34D399', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
            All systems active
          </span>
        </div>
      </div>

      {/* ── KPI CARDS ── */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard icon="💰" label="Total Saved" value={fmt(totalSaved)} sub={`${overallPct}% of all goals`} trendUp />
        <KPICard icon="📈" label="Monthly Rate" value={fmt(monthlyRate)} sub="auto-deposited" trendUp />
        <KPICard icon="🏦" label="Active Vaults" value={`${activeVaults} / ${VAULTS.length}`} sub="1 goal completed" neutral />
        <KPICard icon="🔥" label="Best Streak" value="31 days" sub="Car Down Payment" trendUp />
      </div>

      {/* ── MAIN CONTENT: 3 cols ── */}
      <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 1fr 340px' }}>

        {/* ── LEFT: Vault list ── */}
        <div className="col-span-2 space-y-4">
          <SectionHeader title="Your Vaults" href="/vaults" />
          <div className="space-y-2.5">
            {VAULTS.map((vault, i) => {
              const progress = pct(vault.saved, vault.target)
              const meta = statusMeta[vault.status]
              return (
                <Link key={vault.id} href="/vaults">
                  <div className="glass card-hover rounded-2xl p-4 cursor-pointer" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: `${vault.color}18`, border: `1px solid ${vault.color}30` }}>
                        {vault.icon}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-medium text-white truncate">{vault.name}</span>
                          {vault.streak > 0 && (
                            <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: 'rgba(245,158,11,0.15)', color: '#FCD34D' }}>
                              🔥 {vault.streak}d
                            </span>
                          )}
                        </div>
                        {/* Progress bar */}
                        <div className="flex items-center gap-2.5">
                          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
                            <div className="h-full rounded-full" style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${vault.gradientFrom}, ${vault.gradientTo})` }} />
                          </div>
                          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>{progress}%</span>
                        </div>
                      </div>

                      {/* Amounts */}
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-semibold text-white">{fmt(vault.saved)}</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>of {fmt(vault.target)}</div>
                      </div>

                      {/* Status */}
                      <div className="flex-shrink-0 w-20 text-right">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full" style={{ color: meta.color, background: meta.bg }}>
                          {vault.status === 'complete' ? '★ Done' : vault.status === 'behind' ? '⚠ Behind' : vault.status === 'ahead' ? '↑ Ahead' : '✓ Track'}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* ── RIGHT column ── */}
        <div className="space-y-4">

          {/* AI Coach nudge */}
          <div className="glass rounded-2xl p-5 relative overflow-hidden" style={{ border: '1px solid rgba(59,130,246,0.25)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at top right, rgba(59,130,246,0.12), transparent 70%)' }} />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.2)' }}>
                  <Sparkles size={13} color="#93C5FD" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: '#93C5FD' }}>AI COACH</span>
              </div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.6, marginBottom: 14 }}>
                Your <span style={{ color: '#FCD34D', fontWeight: 500 }}>College Fund</span> is behind by <span style={{ color: '#F87171', fontWeight: 600 }}>$85/month</span>. Bumping your deposit to $235 keeps your August 2030 deadline intact.
              </p>
              <div className="flex gap-2">
                <button className="flex-1 text-xs py-2 rounded-xl font-semibold text-white transition-all hover:opacity-90 active:scale-95" style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', fontSize: 12 }}>
                  Adjust Now
                </button>
                <button className="flex-1 text-xs py-2 rounded-xl font-medium transition-colors" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.55)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 12 }}>
                  Later
                </button>
              </div>
            </div>
          </div>

          {/* Monthly chart */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-1">
              <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>Monthly Savings</span>
              <span className="flex items-center gap-1 text-xs" style={{ color: '#34D399' }}>
                <TrendingUp size={11} /> +218% YTD
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginBottom: 14 }}>Jan – Jun 2025</div>
            <ResponsiveContainer width="100%" height={110}>
              <BarChart data={MONTHLY_DATA} barSize={20} barGap={4}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{ background: '#0F1629', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
                  formatter={(v: number) => [fmt(v), 'Saved']}
                  labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                />
                <Bar dataKey="saved" radius={[4, 4, 0, 0]}>
                  {MONTHLY_DATA.map((_, i) => (
                    <Cell key={i} fill={i === MONTHLY_DATA.length - 1 ? '#3B82F6' : 'rgba(255,255,255,0.08)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Alert cards */}
          <div className="space-y-2">
            {behindVaults.map(v => (
              <div key={v.id} className="rounded-xl p-3.5 flex gap-3 items-start" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}>
                <AlertCircle size={14} color="#F59E0B" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#FCD34D' }}>{v.icon} {v.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>
                    Need {fmt(v.requiredMonthly - v.monthlyDeposit)} more/month to stay on track
                  </div>
                </div>
              </div>
            ))}
            {aheadVaults.map(v => (
              <div key={v.id} className="rounded-xl p-3.5 flex gap-3 items-start" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <CheckCircle2 size={14} color="#10B981" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#34D399' }}>{v.icon} {v.name}</div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Ahead of schedule 🎉</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="glass rounded-2xl p-5">
            <SectionHeader title="Recent Activity" href="#" />
            <div className="mt-3 space-y-3">
              {TRANSACTIONS.slice(0, 6).map(tx => (
                <div key={tx.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0" style={{ background: `${tx.vaultColor}18` }}>
                    {tx.vaultIcon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate" style={{ fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>{tx.vaultName}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>{tx.date}</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: tx.type === 'deposit' ? '#34D399' : '#F87171', flexShrink: 0 }}>
                    {tx.type === 'deposit' ? '+' : '−'}{fmt(tx.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── OVERALL PROGRESS BAR ── */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-white" style={{ fontSize: 15 }}>Total Portfolio Progress</h3>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>
              {fmt(totalSaved)} saved of {fmt(totalTarget)} across all {VAULTS.length} goals
            </p>
          </div>
          <div className="text-right">
            <div className="font-bold text-white" style={{ fontSize: 28, letterSpacing: '-0.03em' }}>{overallPct}%</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>complete</div>
          </div>
        </div>
        {/* Segmented bar */}
        <div className="flex gap-1 h-3 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          {VAULTS.map(v => (
            <div
              key={v.id}
              style={{
                width: `${(v.saved / totalTarget) * 100}%`,
                background: v.color,
                transition: 'width 1s ease',
                minWidth: v.saved > 0 ? 3 : 0,
              }}
              title={`${v.name}: ${fmt(v.saved)}`}
            />
          ))}
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3">
          {VAULTS.map(v => (
            <div key={v.id} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: v.color }} />
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{v.icon} {v.name.split(' ')[0]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function KPICard({ icon, label, value, sub, trendUp, neutral }: {
  icon: string; label: string; value: string; sub: string; trendUp?: boolean; neutral?: boolean
}) {
  return (
    <div className="glass card-hover rounded-2xl p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(255,255,255,0.06)' }}>
          {icon}
        </div>
        {!neutral && (
          <div className="flex items-center gap-1 text-xs px-2 py-1 rounded-full" style={trendUp ? { background: 'rgba(16,185,129,0.12)', color: '#34D399' } : { background: 'rgba(248,113,113,0.12)', color: '#F87171' }}>
            {trendUp ? <TrendingUp size={10} /> : <ArrowDownRight size={10} />}
            {trendUp ? 'Up' : 'Down'}
          </div>
        )}
      </div>
      <div className="font-bold text-white" style={{ fontSize: 22, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{label}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', marginTop: 2 }}>{sub}</div>
    </div>
  )
}

function SectionHeader({ title, href }: { title: string; href: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{title}</h2>
      {href !== '#' && (
        <Link href={href} className="flex items-center gap-1 text-xs transition-colors hover:opacity-80" style={{ color: '#60A5FA', fontSize: 12 }}>
          View all <ChevronRight size={12} />
        </Link>
      )}
    </div>
  )
}
