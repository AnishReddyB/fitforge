import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine } from 'recharts';
import { TrendingUp, Target, Flame, Award } from 'lucide-react';

const TT = (props) => (
  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} {...props} />
);

const MILESTONES = [
  { label: '7-Day Streak', achieved: true, date: 'Jan 22' },
  { label: '10 Workouts', achieved: true, date: 'Jan 29' },
  { label: 'First 1kg Gained', achieved: true, date: 'Feb 5' },
  { label: '30-Day Streak', achieved: false, date: null },
  { label: '2kg Milestone', achieved: false, date: null },
];

export default function ClientProgress() {
  const { progress, clientData } = useApp();
  const [tab, setTab] = useState('weight');

  const latest = progress[progress.length - 1];
  const first = progress[0];
  const weightGain = (latest.weight - first.weight).toFixed(1);
  const fatLoss = (first.fat - latest.fat).toFixed(1);
  const musclGain = (latest.muscle - first.muscle).toFixed(1);

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          Your <span className="gradient-text">Progress</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Track every gain, every week</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Weight Gained', value: `+${weightGain}kg`, icon: TrendingUp, color: '#4ade80', sub: 'vs start' },
          { label: 'Body Fat Lost', value: `-${fatLoss}%`, icon: Flame, color: '#f97316', sub: 'vs start' },
          { label: 'Muscle Added', value: `+${musclGain}kg`, icon: Target, color: '#60a5fa', sub: 'lean mass' },
          { label: 'Streak', value: `${clientData.streak}d 🔥`, icon: Award, color: '#fbbf24', sub: 'consecutive days' },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
              <Icon size={14} color={color} />
            </div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color, marginBottom: 2 }}>{value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Chart tabs */}
      <div className="tab-nav" style={{ marginBottom: 20, maxWidth: 360 }}>
        {[['weight','Weight'], ['muscle','Muscle'], ['fat','Body Fat']].map(([key, label]) => (
          <button key={key} className={`tab-btn ${tab === key ? 'active' : ''}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      {/* Chart */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600 }}>
            {tab === 'weight' ? 'Body Weight (kg)' : tab === 'muscle' ? 'Lean Muscle Mass (kg)' : 'Body Fat (%)'}
          </h3>
          <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>
            {tab === 'weight' && `${first.weight} → ${latest.weight} kg`}
            {tab === 'muscle' && `${first.muscle} → ${latest.muscle} kg`}
            {tab === 'fat' && `${first.fat} → ${latest.fat} %`}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={progress}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} domain={['auto','auto']} />
            <TT />
            <Area type="monotone" dataKey={tab} stroke="var(--accent)" strokeWidth={2.5} fill="url(#areaGrad)" dot={{ fill: 'var(--accent)', r: 4 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Goal progress */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Goal: {clientData.goal}</h3>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Current</span>
              <span style={{ fontSize: 13, fontWeight: 600 }}>{latest.weight} kg</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Target</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{clientData.targetWeight} kg</span>
            </div>
            <div className="progress-bar" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: `${Math.min(100, Math.round(((latest.weight - clientData.weight) / (clientData.targetWeight - clientData.weight)) * 100))}%` }} />
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>
              {Math.round(((latest.weight - clientData.weight) / (clientData.targetWeight - clientData.weight)) * 100)}% to goal · Est. 8 weeks remaining
            </div>
          </div>
          <div className="divider" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[['Workouts Done', clientData.completedWorkouts], ['Plan Week', '6 of 12'], ['Adherence', '88%'], ['Trainer Rating', '⭐ 5.0']].map(([l,v]) => (
              <div key={l} style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Milestones</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MILESTONES.map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 12px', borderRadius: 10, background: m.achieved ? 'rgba(74,222,128,0.06)' : 'var(--bg-secondary)', border: `1px solid ${m.achieved ? 'rgba(74,222,128,0.2)' : 'var(--border)'}` }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: m.achieved ? 'rgba(74,222,128,0.15)' : 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, border: `1px solid ${m.achieved ? 'rgba(74,222,128,0.3)' : 'var(--border)'}` }}>
                  {m.achieved ? <Award size={12} color="#4ade80" /> : <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{i+1}</span>}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, flex: 1, color: m.achieved ? 'var(--text-primary)' : 'var(--text-muted)' }}>{m.label}</span>
                {m.achieved ? (
                  <span style={{ fontSize: 11, color: '#4ade80' }}>{m.date}</span>
                ) : (
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Locked</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
