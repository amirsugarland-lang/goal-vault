'use client'
import { BADGES, totalXP } from '@/lib/data'
import { Trophy, Star, Zap, Award, Lock } from 'lucide-react'

const LEVEL_THRESHOLDS = [0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500, 5500]
const currentLevel = LEVEL_THRESHOLDS.findIndex((t, i) => totalXP >= t && (LEVEL_THRESHOLDS[i+1] === undefined || totalXP < LEVEL_THRESHOLDS[i+1]))
const nextThreshold = LEVEL_THRESHOLDS[currentLevel + 1] ?? (LEVEL_THRESHOLDS[currentLevel] + 1000)
const prevThreshold = LEVEL_THRESHOLDS[currentLevel] ?? 0
const levelPct = Math.round(((totalXP - prevThreshold) / (nextThreshold - prevThreshold)) * 100)

const LEVEL_NAMES = ['Beginner','Saver','Builder','Committed','Consistent','Motivated','Dedicated','Expert','Master','Elite','Legend']

const CATEGORIES = [
  { key: 'milestone', label: 'Milestones', icon: '🏆', color: '#F59E0B' },
  { key: 'streak',    label: 'Streaks',    icon: '🔥', color: '#F87171' },
  { key: 'goal',      label: 'Goals',      icon: '🎯', color: '#34D399' },
  { key: 'special',   label: 'Special',    icon: '✨', color: '#A78BFA' },
]

export default function AchievementsPage() {
  const earned = BADGES.filter(b => b.earned).length

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white" style={{ letterSpacing: '-0.02em' }}>Achievements</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
          {earned} of {BADGES.length} badges earned · {totalXP.toLocaleString()} XP total
        </p>
      </div>

      {/* Level card */}
      <div className="glass rounded-2xl p-6 relative overflow-hidden" style={{ border: '1px solid rgba(139,92,246,0.25)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at right, rgba(139,92,246,0.12), transparent 60%)' }} />
        <div className="relative flex items-center gap-6">
          {/* Level ring */}
          <div className="relative flex-shrink-0">
            <svg width={96} height={96} style={{ transform: 'rotate(-90deg)' }}>
              <circle cx={48} cy={48} r={40} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
              <circle
                cx={48} cy={48} r={40} fill="none"
                stroke="url(#lvlGrad)" strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - levelPct / 100)}`}
                style={{ transition: 'stroke-dashoffset 1s ease' }}
              />
              <defs>
                <linearGradient id="lvlGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-bold text-white" style={{ fontSize: 22, lineHeight: 1 }}>{currentLevel}</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>LEVEL</div>
            </div>
          </div>

          {/* Level info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-bold text-white" style={{ fontSize: 20, letterSpacing: '-0.01em' }}>
                {LEVEL_NAMES[currentLevel] ?? 'Legend'}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: 'rgba(139,92,246,0.2)', color: '#C4B5FD', border: '1px solid rgba(139,92,246,0.3)' }}>
                Level {currentLevel}
              </span>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginBottom: 14 }}>
              {totalXP.toLocaleString()} XP · {(nextThreshold - totalXP).toLocaleString()} XP to Level {currentLevel + 1}
            </div>
            {/* XP bar */}
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.07)' }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${levelPct}%`, background: 'linear-gradient(90deg, #7C3AED, #A78BFA)', boxShadow: '0 0 12px rgba(139,92,246,0.5)' }}
              />
            </div>
            <div className="flex justify-between mt-1.5" style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>
              <span>{prevThreshold.toLocaleString()} XP</span>
              <span>{nextThreshold.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-5 flex-shrink-0">
            {[
              { label: 'Badges',   value: `${earned}/${BADGES.length}`, icon: <Award size={14} /> },
              { label: 'Total XP', value: totalXP.toLocaleString(),     icon: <Star size={14} /> },
              { label: 'Streak',   value: '31 days',                    icon: <Zap size={14} /> },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="flex justify-center mb-1" style={{ color: '#A78BFA' }}>{s.icon}</div>
                <div className="font-bold text-white" style={{ fontSize: 16 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badge categories */}
      {CATEGORIES.map(cat => {
        const catBadges = BADGES.filter(b => b.category === cat.key)
        const catEarned = catBadges.filter(b => b.earned).length
        return (
          <div key={cat.key} className="space-y-3">
            {/* Category header */}
            <div className="flex items-center gap-3">
              <span className="text-lg">{cat.icon}</span>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{cat.label}</h2>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>{catEarned}/{catBadges.length}</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
            </div>

            {/* Badge grid */}
            <div className="grid grid-cols-4 gap-3">
              {catBadges.map(badge => (
                <BadgeCard key={badge.id} badge={badge} color={cat.color} />
              ))}
            </div>
          </div>
        )
      })}

      {/* Streak section */}
      <div className="glass rounded-2xl p-6">
        <h2 className="font-semibold text-white mb-5" style={{ fontSize: 15 }}>Saving Streaks</h2>
        <div className="grid grid-cols-3 gap-4">
          <StreakCard label="Current Streak" value="31 days" icon="🔥" sub="Car Down Payment" active />
          <StreakCard label="Longest Streak" value="42 days" icon="⚡" sub="Apr–May 2025" />
          <StreakCard label="Total Streaks"   value="6 total" icon="🌟" sub="3+ days each" />
        </div>

        {/* Visual streak calendar */}
        <div className="mt-5">
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>Last 30 days</div>
          <div className="flex gap-1 flex-wrap">
            {Array.from({ length: 30 }, (_, i) => {
              const active = i >= 1 && Math.random() > 0.15
              return (
                <div
                  key={i}
                  title={`Day ${30 - i}`}
                  className="w-6 h-6 rounded"
                  style={{ background: active ? 'rgba(59,130,246,0.6)' : 'rgba(255,255,255,0.06)', border: active ? '1px solid rgba(59,130,246,0.3)' : '1px solid rgba(255,255,255,0.04)' }}
                />
              )
            })}
          </div>
          <div className="flex items-center gap-2 mt-2" style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
            <div className="w-3 h-3 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} /> No deposit
            <div className="w-3 h-3 rounded" style={{ background: 'rgba(59,130,246,0.6)' }} /> Deposited
          </div>
        </div>
      </div>
    </div>
  )
}

function BadgeCard({ badge, color }: { badge: (typeof BADGES)[0]; color: string }) {
  return (
    <div
      className="rounded-2xl p-4 text-center transition-all"
      style={{
        background: badge.earned ? `${color}10` : 'rgba(255,255,255,0.03)',
        border: badge.earned ? `1px solid ${color}30` : '1px solid rgba(255,255,255,0.07)',
        opacity: badge.earned ? 1 : 0.55,
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mx-auto mb-3"
        style={{
          background: badge.earned ? `${color}18` : 'rgba(255,255,255,0.06)',
          ...(badge.earned ? { boxShadow: `0 4px 16px ${color}30` } : {}),
          filter: badge.earned ? 'none' : 'grayscale(1)',
        }}
      >
        {badge.earned ? badge.icon : <Lock size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />}
      </div>
      <div className="font-semibold mb-1" style={{ fontSize: 12.5, color: badge.earned ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.4)' }}>
        {badge.name}
      </div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', lineHeight: 1.4, marginBottom: 8 }}>
        {badge.description}
      </div>
      {badge.earned ? (
        <div style={{ fontSize: 10, color, fontWeight: 600 }}>
          +{badge.xp} XP · {badge.earnedDate}
        </div>
      ) : (
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>
          +{badge.xp} XP · Locked
        </div>
      )}
    </div>
  )
}

function StreakCard({ label, value, icon, sub, active }: { label: string; value: string; icon: string; sub: string; active?: boolean }) {
  return (
    <div className="rounded-xl p-4 text-center" style={{ background: active ? 'rgba(245,158,11,0.1)' : 'rgba(255,255,255,0.04)', border: active ? '1px solid rgba(245,158,11,0.25)' : '1px solid rgba(255,255,255,0.07)' }}>
      <div className="text-2xl mb-2">{icon}</div>
      <div className="font-bold text-white" style={{ fontSize: 18 }}>{value}</div>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{label}</div>
      <div style={{ fontSize: 11, color: active ? '#FCD34D' : 'rgba(255,255,255,0.3)', marginTop: 2 }}>{sub}</div>
    </div>
  )
}
