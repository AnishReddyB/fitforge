import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, MessageCircle, Edit3, TrendingUp, Filter } from 'lucide-react';

const STATS = [
  { name: 'Arjun Mehta', avatar: 'AM', workoutsThisWeek: 4, caloriesAvg: 2850, proteinAvg: 168, lastCheckin: '2d ago', notes: 'Increase bench weight next session' },
  { name: 'Priya Sharma', avatar: 'PS', workoutsThisWeek: 2, caloriesAvg: 1850, proteinAvg: 110, lastCheckin: '1d ago', notes: 'Struggling with consistency, send motivational message' },
  { name: 'Ravi Nair', avatar: 'RN', workoutsThisWeek: 5, caloriesAvg: 3200, proteinAvg: 200, lastCheckin: 'Today', notes: 'Ready to progress to advanced programming' },
  { name: 'Sneha Patil', avatar: 'SP', workoutsThisWeek: 0, caloriesAvg: 1500, proteinAvg: 78, lastCheckin: '3d ago', notes: 'Follow up — no check-in in 3 days' },
];

export default function TrainerClients() {
  const { clients } = useApp();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState(clients[0]);

  const filtered = clients.filter(c =>
    (filterStatus === 'all' || c.status === filterStatus) &&
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const clientStats = STATS.find(s => s.name === selected?.name) || STATS[0];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          My <span className="gradient-text">Clients</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Monitor, message and manage your client roster</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20 }}>
        {/* Client list */}
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={14} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input style={{ paddingLeft: 32 }} placeholder="Search clients..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ width: 100 }}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filtered.map(client => (
              <div key={client.id} onClick={() => setSelected(client)}
                style={{ padding: '14px 16px', borderRadius: 12, cursor: 'pointer', border: `1px solid ${selected?.id === client.id ? 'var(--accent)' : 'var(--border)'}`, background: selected?.id === client.id ? 'var(--accent-dim)' : 'var(--bg-card)', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div className={`avatar ${client.status === 'inactive' ? 'avatar-blue' : 'avatar-orange'}`} style={{ width: 40, height: 40 }}>{client.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{client.name}</span>
                      <span className={`badge ${client.status === 'active' ? 'badge-green' : 'badge-red'}`}>{client.status}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{client.goal} · {client.level}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Active {client.lastActive}</span>
                      <span style={{ fontSize: 11, color: client.streak > 10 ? 'var(--accent)' : 'var(--text-muted)' }}>🔥 {client.streak} streak</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Client detail */}
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Profile header */}
            <div className="card-accent" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                  <div className="avatar avatar-orange" style={{ width: 56, height: 56, fontSize: 18 }}>{selected.avatar}</div>
                  <div>
                    <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 4 }}>{selected.name}</h2>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <span className="badge badge-orange">{selected.goal}</span>
                      <span className="badge badge-gray">{selected.level}</span>
                      <span className={`badge ${selected.status === 'active' ? 'badge-green' : 'badge-red'}`}>{selected.status}</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-ghost" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 13 }}>
                    <MessageCircle size={13} /> Message
                  </button>
                  <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', fontSize: 13 }}>
                    <Edit3 size={13} /> Edit Plan
                  </button>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { label: 'Workouts / Week', value: `${clientStats.workoutsThisWeek}/6`, good: clientStats.workoutsThisWeek >= 4 },
                { label: 'Avg Calories', value: clientStats.caloriesAvg.toLocaleString(), good: true },
                { label: 'Avg Protein', value: `${clientStats.proteinAvg}g`, good: clientStats.proteinAvg >= 150 },
                { label: 'Streak', value: `${selected.streak}d 🔥`, good: selected.streak > 7 },
              ].map(({ label, value, good }) => (
                <div key={label} className="stat-card">
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: good ? 'var(--text-primary)' : '#f87171' }}>{value}</div>
                </div>
              ))}
            </div>

            {/* Body stats */}
            <div className="card" style={{ padding: 20 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16 }}>Body Stats & Goal Progress</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Current Weight</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{selected.weight} kg</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Target Weight</span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{selected.targetWeight} kg</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Remaining</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{Math.abs(selected.targetWeight - selected.weight)} kg</span>
                  </div>
                </div>
                <div>
                  <div style={{ marginBottom: 8, fontSize: 12, color: 'var(--text-muted)' }}>Goal progress</div>
                  <div className="progress-bar" style={{ height: 8, marginBottom: 4 }}>
                    <div className="progress-fill" style={{ width: '42%' }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>42% to goal · Est. 8 weeks</div>
                </div>
              </div>
            </div>

            {/* Trainer note */}
            <div className="card" style={{ padding: 20 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Trainer Notes</h4>
              <div style={{ padding: '12px 14px', background: 'var(--bg-secondary)', borderRadius: 8, borderLeft: '3px solid var(--accent)', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {clientStats.notes}
              </div>
              <textarea placeholder="Add a new note for this client..." style={{ marginTop: 12, resize: 'vertical', minHeight: 70 }} />
              <button className="btn-primary" style={{ marginTop: 8, fontSize: 13, padding: '8px 16px' }}>Save Note</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
