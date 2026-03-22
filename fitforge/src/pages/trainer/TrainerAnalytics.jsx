import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ADHERENCE = [
  { name: 'Arjun', workout: 92, nutrition: 85 },
  { name: 'Priya', workout: 60, nutrition: 70 },
  { name: 'Ravi', workout: 98, nutrition: 90 },
  { name: 'Sneha', workout: 35, nutrition: 50 },
];

const GOAL_DATA = [
  { name: 'Muscle Gain', value: 2, color: '#f97316' },
  { name: 'Fat Loss', value: 1, color: '#60a5fa' },
  { name: 'Endurance', value: 1, color: '#4ade80' },
];

const MONTHLY = [
  { month: 'Sep', checkins: 18, workouts: 72 },
  { month: 'Oct', checkins: 22, workouts: 88 },
  { month: 'Nov', checkins: 19, workouts: 76 },
  { month: 'Dec', checkins: 25, workouts: 100 },
  { month: 'Jan', checkins: 28, workouts: 112 },
  { month: 'Feb', checkins: 30, workouts: 120 },
];

const TT = ({ contentStyle, ...rest }) => (
  <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12, ...contentStyle }} {...rest} />
);

export default function TrainerAnalytics() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          Analytics <span className="gradient-text">Overview</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Track client performance, adherence and business growth</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Workouts Logged', value: '120', sub: 'This month', color: '#f97316' },
          { label: 'Avg Adherence Rate', value: '71%', sub: 'Across all clients', color: '#4ade80' },
          { label: 'Client Check-ins', value: '30', sub: 'This month', color: '#60a5fa' },
          { label: 'Plans Delivered', value: '4', sub: 'Active plans', color: '#fbbf24' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="stat-card">
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 34, color, marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Client Adherence (Workout vs Nutrition)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ADHERENCE} barGap={4}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} unit="%" />
              <TT formatter={(v, n) => [`${v}%`, n === 'workout' ? 'Workout' : 'Nutrition']} />
              <Bar dataKey="workout" fill="#f97316" radius={[4,4,0,0]} />
              <Bar dataKey="nutrition" fill="#60a5fa" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
              <div style={{ width: 10, height: 10, background: '#f97316', borderRadius: 2 }} /> Workout
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
              <div style={{ width: 10, height: 10, background: '#60a5fa', borderRadius: 2 }} /> Nutrition
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Monthly Workout Volume</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={MONTHLY}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <TT />
              <Line type="monotone" dataKey="workouts" stroke="#f97316" strokeWidth={2.5} dot={false} name="Workouts" />
              <Line type="monotone" dataKey="checkins" stroke="#4ade80" strokeWidth={2} dot={false} name="Check-ins" strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 20 }}>
        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 20 }}>Client Goals Breakdown</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={GOAL_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {GOAL_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <TT formatter={(v, n, p) => [v + ' clients', p.payload.name]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
            {GOAL_DATA.map(g => (
              <div key={g.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, background: g.color, borderRadius: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{g.name}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{g.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Client Performance Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {ADHERENCE.map(c => (
              <div key={c.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</span>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <span style={{ fontSize: 12, color: '#f97316' }}>W: {c.workout}%</span>
                    <span style={{ fontSize: 12, color: '#60a5fa' }}>N: {c.nutrition}%</span>
                  </div>
                </div>
                <div className="progress-bar" style={{ height: 6 }}>
                  <div className="progress-fill" style={{ width: `${(c.workout + c.nutrition) / 2}%`, background: c.workout < 50 ? '#f87171' : 'var(--accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
