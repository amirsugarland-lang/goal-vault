'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { VAULTS, fmt, pct } from '@/lib/data'
import { Check, ChevronDown, Zap, Calendar, Split, ArrowLeft } from 'lucide-react'

type Mode = 'single' | 'split' | 'auto'

export default function DepositPage() {
  const router = useRouter()
  const [amount, setAmount] = useState('')
  const [mode, setMode] = useState<Mode>('single')
  const [selectedVault, setSelectedVault] = useState(VAULTS[0].id)
  const [splits, setSplits] = useState<Record<string, number>>({})
  const [frequency, setFrequency] = useState('one-time')
  const [submitted, setSubmitted] = useState(false)

  const vault = VAULTS.find(v => v.id === selectedVault)!
  const numAmt = parseFloat(amount) || 0
  const splitTotal = Object.values(splits).reduce((s, v) => s + v, 0)

  const PRESETS = ['25', '50', '100', '250', '500', '1000']

  const submit = () => {
    if (!numAmt) return
    setSubmitted(true)
    setTimeout(() => { router.push('/') }, 2000)
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto flex flex-col items-center justify-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
        <div className="text-center fade-up">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(16,185,129,0.2)', border: '2px solid rgba(16,185,129,0.4)' }}>
            <Check size={36} color="#10B981" strokeWidth={2.5} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2" style={{ letterSpacing: '-0.02em' }}>Deposit Successful!</h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.5)' }}>
            {fmt(numAmt)} → {mode === 'single' ? vault.name : 'multiple vaults'}
          </p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', marginTop: 8 }}>Returning to dashboard…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => router.back()} className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <ArrowLeft size={15} style={{ color: 'rgba(255,255,255,0.6)' }} />
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-white" style={{ letterSpacing: '-0.02em' }}>Make a Deposit</h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Add money to one or multiple vaults</p>
        </div>
      </div>

      {/* Amount input */}
      <div className="glass rounded-2xl p-6">
        <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: 16 }}>Amount</label>
        <div className="flex items-center gap-3 mb-4">
          <span style={{ fontSize: 32, fontWeight: 300, color: 'rgba(255,255,255,0.4)' }}>$</span>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="0"
            className="flex-1 bg-transparent text-white outline-none"
            style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em' }}
          />
        </div>
        {/* Preset amounts */}
        <div className="flex gap-2 flex-wrap">
          {PRESETS.map(p => (
            <button
              key={p}
              onClick={() => setAmount(p)}
              className="px-3 py-1.5 rounded-xl text-sm font-medium transition-all hover:opacity-80"
              style={amount === p
                ? { background: 'rgba(59,130,246,0.25)', color: '#93C5FD', border: '1px solid rgba(59,130,246,0.4)' }
                : { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 13 }
              }
            >
              ${p}
            </button>
          ))}
        </div>
      </div>

      {/* Mode tabs */}
      <div className="glass rounded-2xl p-5">
        <label style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: 12 }}>Deposit Type</label>
        <div className="flex gap-2 mb-5">
          {([['single', '🏦', 'Single Vault'], ['split', '✂️', 'Split Deposit'], ['auto', '⚡', 'Set Automation']] as [Mode, string, string][]).map(([m, icon, label]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="flex items-center gap-2 flex-1 py-2.5 rounded-xl text-sm font-medium transition-all"
              style={mode === m
                ? { background: 'rgba(59,130,246,0.2)', color: '#93C5FD', border: '1px solid rgba(59,130,246,0.35)', fontSize: 13 }
                : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 13 }
              }
            >
              <span>{icon}</span> {label}
            </button>
          ))}
        </div>

        {/* Single vault selector */}
        {mode === 'single' && (
          <div className="space-y-2">
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 8 }}>Select Vault</label>
            {VAULTS.filter(v => v.status !== 'complete').map(v => {
              const progress = pct(v.saved, v.target)
              const sel = selectedVault === v.id
              return (
                <div
                  key={v.id}
                  onClick={() => setSelectedVault(v.id)}
                  className="flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all"
                  style={sel
                    ? { background: `${v.color}15`, border: `1px solid ${v.color}40` }
                    : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }
                  }
                >
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: `${v.color}20` }}>{v.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>{v.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <div className="h-full rounded-full" style={{ width: `${progress}%`, background: v.color }} />
                      </div>
                      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{progress}%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{fmt(v.saved)}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>of {fmt(v.target)}</div>
                  </div>
                  {sel && <Check size={14} style={{ color: v.color, flexShrink: 0 }} />}
                </div>
              )
            })}
          </div>
        )}

        {/* Split deposit */}
        {mode === 'split' && (
          <div className="space-y-2">
            <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 8 }}>
              Set amount for each vault · Total: <span style={{ color: splitTotal > numAmt ? '#F87171' : '#34D399' }}>{fmt(splitTotal)}</span> of {fmt(numAmt)}
            </label>
            {VAULTS.filter(v => v.status !== 'complete').map(v => (
              <div key={v.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <span className="text-lg">{v.icon}</span>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', flex: 1 }}>{v.name}</span>
                <div className="flex items-center gap-1">
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>$</span>
                  <input
                    type="number"
                    value={splits[v.id] ?? ''}
                    onChange={e => setSplits(prev => ({ ...prev, [v.id]: parseFloat(e.target.value) || 0 }))}
                    placeholder="0"
                    className="w-20 bg-transparent text-white outline-none text-right"
                    style={{ fontSize: 14, fontWeight: 500 }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Automation */}
        {mode === 'auto' && (
          <div className="space-y-4">
            <div>
              <label style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 8 }}>Frequency</label>
              <div className="grid grid-cols-4 gap-2">
                {['Daily','Weekly','Biweekly','Monthly'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFrequency(f.toLowerCase())}
                    className="py-2 rounded-xl text-xs font-medium transition-all"
                    style={frequency === f.toLowerCase()
                      ? { background: 'rgba(59,130,246,0.2)', color: '#93C5FD', border: '1px solid rgba(59,130,246,0.35)' }
                      : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', border: '1px solid rgba(255,255,255,0.08)' }
                    }
                  >{f}</button>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-4" style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)' }}>
              <div className="flex items-center gap-2 mb-1">
                <Zap size={13} color="#60A5FA" />
                <span style={{ fontSize: 13, fontWeight: 600, color: '#93C5FD' }}>Automation Preview</span>
              </div>
              <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>
                {fmt(numAmt || 0)} will be deposited {frequency} to <strong style={{ color: 'rgba(255,255,255,0.75)' }}>{vault.name}</strong>. You can pause or cancel anytime.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Impact preview */}
      {numAmt > 0 && mode === 'single' && (
        <div className="glass rounded-2xl p-5" style={{ border: `1px solid ${vault.color}25` }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 14 }}>Deposit Impact</div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>New Balance</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: '#34D399' }}>{fmt(vault.saved + numAmt)}</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>New Progress</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: vault.color }}>{pct(vault.saved + numAmt, vault.target)}%</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginBottom: 4 }}>Remaining</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{fmt(Math.max(0, vault.target - vault.saved - numAmt))}</div>
            </div>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={submit}
        disabled={!numAmt || numAmt <= 0}
        className="w-full py-3.5 rounded-2xl font-semibold text-white text-base transition-all hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
        style={{ background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', fontSize: 15 }}
      >
        {mode === 'auto' ? `Schedule ${frequency} deposit of ${fmt(numAmt)}` : `Deposit ${numAmt ? fmt(numAmt) : '$0'} →`}
      </button>
    </div>
  )
}
