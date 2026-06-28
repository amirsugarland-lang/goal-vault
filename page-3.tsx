'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Bot, Sparkles, AlertCircle, CheckCircle2, TrendingUp, Lightbulb, ChevronRight, RefreshCw } from 'lucide-react'
import { VAULTS, fmt } from '@/lib/data'

interface Msg { role: 'user' | 'coach'; text: string; time: string }

const QUICK = [
  'Am I on track for all my goals?',
  'How much should I save weekly?',
  'Which goal needs attention now?',
  'What if I withdraw $500 from Bali?',
  'Can I add a new goal this month?',
  'Show me my best saving strategy',
]

const REPLIES: Record<string, string> = {
  default: `Good question. Based on your current savings of ${fmt(30300)} across 8 vaults and a monthly rate of ${fmt(2020)}, you're in solid shape overall. For more specific advice, try asking about a particular vault or goal.`,
  'am i on track for all my goals?': `Here's your full goal status:\n\n✅ On Track: Car Down Payment, MacBook Pro, House Down Payment, Wedding Fund\n🚀 Ahead: Bali Vacation (+${fmt(150)}/month buffer)\n⚠️ Behind: College Tuition Fund (needs +$85/mo), Business Startup (needs +$20/mo)\n🏆 Complete: Emergency Fund\n\nOverall you're doing great — 6 of 8 vaults are healthy. Focus your next extra dollar on the College Fund.`,
  'how much should i save weekly?': `Your current weekly breakdown targets:\n\n🎓 College Fund: $54/wk (doing $35 — increase needed)\n🚗 Car Down Payment: $74/wk ✓\n🏝️ Bali Vacation: $40/wk ✓ (actually ahead)\n💻 MacBook Pro: $30/wk ✓\n🏠 House Down Payment: $196/wk ✓\n💍 Wedding Fund: $92/wk ✓\n🚀 Business Startup: $51/wk (doing $46 — slightly behind)\n\nTotal weekly target: **$537/week** · Current: **$512/week**\nYou're $25/week short. One small adjustment closes the gap.`,
  'which goal needs attention now?': `Right now, the **College Tuition Fund** needs your attention most.\n\nHere's why:\n• It's your only Critical-priority vault that's behind schedule\n• Current: $150/month · Required: $235/month\n• Gap: $85/month — if not fixed, your August 2030 deadline slips to late 2031\n\nMy recommendation: Redirect $85/month from your Bali Vacation fund (currently ahead by ~$150/mo) to the College Fund temporarily. You'll still hit Bali on time and rescue the College timeline.`,
  'what if i withdraw $500 from bali?': `Modeling a $500 withdrawal from Bali Vacation:\n\n📊 Current balance: $1,890 → New balance: $1,390\n📅 Current completion: November 2025\n⏳ New completion: January 2026 (+2 months)\n\nBecause Bali is already ahead of schedule, you actually have a $150/month buffer. A $500 withdrawal is recoverable — you'd still likely arrive in Bali on time if you maintain $175/month deposits.\n\nVerdict: Low risk if you maintain current automation. I'd still say keep it in — let the streak build. 🏝️`,
  'can i add a new goal this month?': `Let's run the math on adding a new goal.\n\n💰 Current monthly savings: $2,020/month\n🎯 Already committed: $2,020/month (fully allocated)\n\nHonestly, you're at capacity. Adding a new vault right now without increasing income or cutting another goal will put everything slightly behind.\n\nOptions:\n1. **Pause Business Startup** (lowest ROI right now) and redirect $200/month to a new goal\n2. **Reduce Bali deposits** from $175 to $100/month (still on track) and free $75/month\n3. **Wait until March 2026** when your MacBook is fully funded — that frees $125/month\n\nWhat goal were you thinking of adding?`,
  'show me my best saving strategy': `Based on your profile, here's your optimized savings strategy:\n\n**Priority Order:**\n1. 🛡️ Emergency Fund — DONE ✅ Stop contributions\n2. 🎓 College Fund — CRITICAL. Bump to $235/month immediately\n3. 🚗 Car Down Payment — On track, maintain $320/month\n4. 🏠 House Down Payment — Long game, keep $850/month going\n5. 💍 Wedding Fund — On track, $400/month is perfect\n6. 🏝️ Bali — Ahead! Drop to $125/month and redirect $50 to College\n7. 💻 MacBook — On track, $125/month is fine\n8. 🚀 Business Startup — Under-funded. Try to get to $220/month\n\n**Net effect:** You close the College Fund gap and still hit every other deadline. Total reallocation needed: $85/month.`,
}

const INSIGHTS = [
  { icon: <AlertCircle size={13} />, type: 'warning', title: 'College Fund behind',   body: 'Needs +$85/month to stay on schedule for Aug 2030.' },
  { icon: <CheckCircle2 size={13} />, type: 'success', title: 'Emergency Fund complete', body: 'Fully funded at $6,000. 6 months of runway secured.' },
  { icon: <TrendingUp size={13} />,  type: 'info',    title: 'Bali Vacation is ahead', body: 'Running $150/month ahead. You have flexibility here.' },
  { icon: <Lightbulb size={13} />,   type: 'tip',     title: 'Automation opportunity', body: 'Business Startup has no auto-deposit. Set one up to build the habit.' },
]

const typeStyle: Record<string, { bg: string; border: string; iconColor: string; titleColor: string }> = {
  warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)',  iconColor: '#F59E0B', titleColor: '#FCD34D' },
  success: { bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)',  iconColor: '#10B981', titleColor: '#34D399' },
  info:    { bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.2)',  iconColor: '#60A5FA', titleColor: '#93C5FD' },
  tip:     { bg: 'rgba(167,139,250,0.08)',border: 'rgba(167,139,250,0.2)', iconColor: '#A78BFA', titleColor: '#C4B5FD' },
}

const INITIAL: Msg[] = [
  {
    role: 'coach',
    text: `Hey Alex! 👋 I've reviewed all 8 of your vaults. Here's your snapshot:\n\n📊 Total saved: $30,300 across 8 goals\n✅ 1 goal complete (Emergency Fund)\n⚠️ 2 goals need attention (College Fund, Business Startup)\n🚀 Everything else is on track or ahead\n\nYour College Fund is the one to focus on today. Want me to walk you through a fix?`,
    time: 'Just now',
  },
]

export default function CoachPage() {
  const [msgs, setMsgs] = useState<Msg[]>(INITIAL)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  const send = (text: string) => {
    if (!text.trim() || loading) return
    setMsgs(m => [...m, { role: 'user', text, time: 'Now' }])
    setInput('')
    setLoading(true)
    setTimeout(() => {
      const key = text.toLowerCase().trim()
      const reply = REPLIES[key] ?? REPLIES.default
      setMsgs(m => [...m, { role: 'coach', text: reply, time: 'Just now' }])
      setLoading(false)
    }, 1100)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-white" style={{ letterSpacing: '-0.02em' }}>AI Savings Coach</h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Proactive advice based on your goals, patterns, and deadlines</p>
      </div>

      <div className="grid gap-5" style={{ gridTemplateColumns: '1fr 320px' }}>
        {/* Chat */}
        <div className="glass rounded-2xl flex flex-col overflow-hidden" style={{ height: 'calc(100vh - 220px)', minHeight: 500 }}>
          {/* Chat header */}
          <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.2)' }}>
              <Bot size={16} color="#93C5FD" />
            </div>
            <div>
              <div className="font-semibold text-white" style={{ fontSize: 14 }}>GoalVault AI Coach</div>
              <div className="flex items-center gap-1.5" style={{ fontSize: 11 }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot" />
                <span style={{ color: 'rgba(255,255,255,0.4)' }}>Always available</span>
              </div>
            </div>
            <button className="ml-auto p-2 rounded-lg transition-colors" style={{ background: 'rgba(255,255,255,0.05)' }} onClick={() => setMsgs(INITIAL)}>
              <RefreshCw size={13} style={{ color: 'rgba(255,255,255,0.35)' }} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {msgs.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                {msg.role === 'coach' && (
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'rgba(59,130,246,0.2)' }}>
                    <Bot size={13} color="#93C5FD" />
                  </div>
                )}
                <div style={{ maxWidth: '78%' }}>
                  <div
                    className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-coach'}
                    style={{
                      padding: '12px 16px',
                      fontSize: 13.5,
                      lineHeight: 1.65,
                      ...(msg.role === 'user'
                        ? { background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', color: 'white' }
                        : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.82)', border: '1px solid rgba(255,255,255,0.08)' }
                      )
                    }}
                  >
                    {msg.text.split('\n').map((line, j) => {
                      const parts = line.split(/\*\*(.*?)\*\*/)
                      return (
                        <p key={j} style={{ marginTop: j > 0 && line === '' ? 8 : j > 0 ? 2 : 0 }}>
                          {parts.map((part, k) =>
                            k % 2 === 1
                              ? <strong key={k} style={{ color: msg.role === 'user' ? 'rgba(255,255,255,0.95)' : '#93C5FD' }}>{part}</strong>
                              : part
                          )}
                        </p>
                      )
                    })}
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.2)', marginTop: 4, textAlign: msg.role === 'user' ? 'right' : 'left' }}>
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-1" style={{ background: 'rgba(59,130,246,0.2)' }}>
                  <Bot size={13} color="#93C5FD" />
                </div>
                <div className="chat-bubble-coach px-4 py-3" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex gap-1.5 items-center" style={{ height: 18 }}>
                    {[0, 150, 300].map(d => (
                      <div key={d} className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div className="px-4 pb-2 flex gap-2 flex-wrap">
            {QUICK.map(q => (
              <button
                key={q}
                onClick={() => send(q)}
                disabled={loading}
                className="text-xs px-3 py-1.5 rounded-full transition-all hover:opacity-80 disabled:opacity-40"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 11.5 }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 flex gap-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
              placeholder="Ask anything about your savings…"
              className="flex-1 rounded-xl px-4 py-2.5 text-sm text-white outline-none transition-all"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', fontSize: 13, color: 'rgba(255,255,255,0.9)' }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:opacity-90 active:scale-95 disabled:opacity-30"
              style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)' }}
            >
              <Send size={14} color="white" />
            </button>
          </div>
        </div>

        {/* Right: Insights panel */}
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={14} color="#A78BFA" />
              <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>Proactive Insights</span>
            </div>
            <div className="space-y-3">
              {INSIGHTS.map((ins, i) => {
                const s = typeStyle[ins.type]
                return (
                  <div key={i} className="rounded-xl p-3.5" style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                    <div className="flex items-start gap-2 mb-1">
                      <span style={{ color: s.iconColor, flexShrink: 0, marginTop: 1 }}>{ins.icon}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: s.titleColor }}>{ins.title}</span>
                    </div>
                    <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.55, paddingLeft: 19 }}>{ins.body}</p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Vault quick links */}
          <div className="glass rounded-2xl p-5">
            <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginBottom: 14 }}>Ask about a vault</div>
            <div className="space-y-2">
              {VAULTS.slice(0, 6).map(v => (
                <button
                  key={v.id}
                  onClick={() => send(`Tell me about my ${v.name}`)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:opacity-80 text-left"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <span className="text-base">{v.icon}</span>
                  <span style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.65)', flex: 1 }}>{v.name}</span>
                  <ChevronRight size={12} style={{ color: 'rgba(255,255,255,0.25)' }} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
