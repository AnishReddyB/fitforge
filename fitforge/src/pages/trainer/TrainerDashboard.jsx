import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Users, TrendingUp, Star, Zap, ArrowRight, Activity, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const REVENUE_DATA = [
  { month: 'Sep', revenue: 42000 }, { month: 'Oct', revenue: 51000 },
  { month: 'Nov', revenue: 48000 }, { month: 'Dec', revenue: 58000 },
  { month: 'Jan', revenue: 63000 }, { month: 'Feb', revenue: 71000 },
];

const RECENT_ACTIVITY = [
  { client: 'Arjun Mehta', avatar: 'AM', action: 'Completed Push Day', time: '2h ago', type: 'workout' },
  { client: 'Ravi Nair', avatar: 'RN', action: 'Logged 3100 calories', time: '4h ago', type: 'nutrition' },
  { client: 'Priya Sharma', avatar: 'PS', action: 'Sent a message', time: '6h ago', type: 'message' },
  { client: 'Sneha Patil', avatar: 'SP', action: 'Missed workout — 3 days', time: '1d ago', type: 'missed' },
];

export default function TrainerDashboard() {
  const { trainerData, clients } = useApp();
  const navigate = useNavigate();
  const activeClients = clients.filter(c => c.status === 'active').length;

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Good morning,</div>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          {trainerData.name.split(' ')[0]} <span className="gradient-text">Dashboard</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{trainerData.bio}</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Active Clients', value: activeClients, icon: Users, color: '#f97316', sub: `${clients.length} total` },
          { label: 'Monthly Revenue', value: '₹71K', icon: TrendingUp, color: '#4ade80', sub: '+12% vs last mo' },
          { label: 'Avg Rating', value: '4.9★', icon: Star, color: '#fbbf24', sub: '94 reviews' },
          { label: 'Plans Active', value: clients.length, icon: Zap, color: '#60a5fa', sub: 'This week' },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
              <div style={{ width: 32, height: 32, background: `${color}18`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={14} color={color} />
              </div>
            </div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 36, color: 'var(--text-primary)', marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 12, color: '#4ade80' }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20, marginBottom: 20 }}>
        {/* Revenue chart */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Revenue Overview</h3>
            <span className="badge badge-green">+12% MoM</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={REVENUE_DATA}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
                formatter={(v) => [`₹${(v/1000).toFixed(0)}K`, 'Revenue']}
              />
              <Line type="monotone" dataKey="revenue" stroke="var(--accent)" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Activity feed */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Recent Activity</h3>
          </div>
          {RECENT_ACTIVITY.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12, padding: '13px 20px', borderBottom: i < RECENT_ACTIVITY.length - 1 ? '1px solid var(--border)' : 'none', alignItems: 'center' }}>
              <div className={`avatar avatar-${item.type === 'missed' ? 'red' : 'orange'}`} style={{ width: 34, height: 34, fontSize: 12, background: item.type === 'missed' ? 'rgba(239,68,68,0.12)' : undefined, color: item.type === 'missed' ? '#f87171' : undefined }}>{item.avatar}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{item.client}</div>
                <div style={{ fontSize: 12, color: item.type === 'missed' ? '#f87171' : 'var(--text-secondary)' }}>{item.action}</div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Clients quick view */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600 }}>My Clients</h3>
          <button onClick={() => navigate('/clients')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
            View all <ArrowRight size={13} />
          </button>
        </div>
        {clients.map((client, i) => (
          <div key={client.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px', borderBottom: i < clients.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div className={`avatar ${client.status === 'inactive' ? 'avatar-blue' : 'avatar-orange'}`} style={{ width: 40, height: 40 }}>{client.avatar}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{client.name}</span>
                <span className={`badge ${client.status === 'active' ? 'badge-green' : 'badge-red'}`}>{client.status}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{client.goal} · {client.level}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: client.streak > 10 ? 'var(--accent)' : 'var(--text-secondary)' }}>🔥 {client.streak}d</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{client.lastActive}</div>
            </div>
            <div style={{ width: 100 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>{client.weight}kg → {client.targetWeight}kg</div>
              <div className="progress-bar" style={{ height: 4 }}>
                <div className="progress-fill" style={{ width: `${Math.min(100, Math.abs((client.weight - client.targetWeight) / (client.targetWeight - (client.weight + (client.weight > client.targetWeight ? 8 : -8)))) * 100 || 30)}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
