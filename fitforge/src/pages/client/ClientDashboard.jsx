import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Flame, Dumbbell, Apple, TrendingUp, MessageCircle, ArrowRight, Target, Clock } from 'lucide-react';

const DAYS_SHORT = ['M','T','W','T','F','S','S'];

export default function ClientDashboard() {
  const { clientData, weeklyPlan, activeDay, completedWorkouts } = useApp();
  const navigate = useNavigate();
  const todayPlan = weeklyPlan[activeDay];

  const totalExercises = todayPlan?.exercises?.length || 0;
  const doneToday = Object.keys(completedWorkouts[activeDay] || {}).filter(k => completedWorkouts[activeDay][k]).length;
  const pct = totalExercises > 0 ? Math.round((doneToday / totalExercises) * 100) : 0;

  const caloriesTarget = 2900;
  const caloriesLogged = 2340;
  const proteinTarget = 175;
  const proteinLogged = 142;

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {/* Greeting */}
      <div style={{ marginBottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>Welcome back,</div>
          <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
            {clientData.name.split(' ')[0]} <span className="gradient-text">Let's Go!</span>
          </h1>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span className="badge badge-orange"><Flame size={10} /> {clientData.streak} Day Streak</span>
            <span className="badge badge-blue">Coach: {clientData.trainerName}</span>
            <span className="badge badge-green">Goal: {clientData.goal}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {DAYS_SHORT.map((d, i) => {
            const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
            const isToday = days[i] === activeDay;
            const done = Object.keys(completedWorkouts[days[i]] || {}).some(k => completedWorkouts[days[i]][k]);
            return (
              <div key={i} style={{ width: 36, height: 36, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, background: isToday ? 'var(--accent)' : done ? 'rgba(74,222,128,0.15)' : 'var(--bg-card)', color: isToday ? 'white' : done ? '#4ade80' : 'var(--text-muted)', border: `1px solid ${isToday ? 'var(--accent)' : done ? 'rgba(74,222,128,0.3)' : 'var(--border)'}` }}>
                {d}
              </div>
            );
          })}
        </div>
      </div>

      {/* Today's workout card */}
      <div className="card-accent" style={{ padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Today — {activeDay}</div>
            <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: '0.03em' }}>
              {todayPlan?.type} Day
              {todayPlan?.type === 'Rest' && <span style={{ fontSize: 20, marginLeft: 8 }}>🧘</span>}
            </h2>
          </div>
          <button className="btn-primary" onClick={() => navigate('/workout')} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {todayPlan?.type === 'Rest' ? 'View Recovery' : 'Start Workout'} <ArrowRight size={14} />
          </button>
        </div>
        {todayPlan?.type !== 'Rest' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{doneToday}/{totalExercises} exercises done</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>{pct}%</span>
            </div>
            <div className="progress-bar" style={{ height: 8 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              {todayPlan?.exercises?.slice(0,4).map(ex => (
                <span key={ex.name} className="badge badge-gray">{ex.name}</span>
              ))}
              {(todayPlan?.exercises?.length || 0) > 4 && <span className="badge badge-gray">+{todayPlan.exercises.length - 4} more</span>}
            </div>
          </>
        )}
      </div>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Calories Today', value: caloriesLogged, target: caloriesTarget, unit: 'kcal', icon: Apple, color: '#f97316', pct: Math.round(caloriesLogged/caloriesTarget*100) },
          { label: 'Protein Today', value: proteinLogged, target: proteinTarget, unit: 'g', icon: Target, color: '#60a5fa', pct: Math.round(proteinLogged/proteinTarget*100) },
          { label: 'Workouts Done', value: clientData.completedWorkouts, target: null, unit: 'total', icon: Dumbbell, color: '#4ade80', pct: null },
          { label: 'Current Weight', value: clientData.weight, target: clientData.targetWeight, unit: 'kg', icon: TrendingUp, color: '#fbbf24', pct: null },
        ].map(({ label, value, target, unit, icon: Icon, color, pct }) => (
          <div key={label} className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
              <Icon size={14} color={color} />
            </div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 30, marginBottom: 2 }}>
              {value}<span style={{ fontSize: 16, color: 'var(--text-muted)' }}> {unit}</span>
            </div>
            {target && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Target: {target} {unit}</div>}
            {pct !== null && (
              <div style={{ marginTop: 8 }}>
                <div className="progress-bar" style={{ height: 4 }}>
                  <div className="progress-fill" style={{ width: `${Math.min(100, pct)}%`, background: color }} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {[
          { icon: Dumbbell, label: "Today's Workout", sub: `${totalExercises} exercises · ${todayPlan?.type}`, path: '/workout', color: '#f97316' },
          { icon: Apple, label: 'Nutrition Plan', sub: `${caloriesTarget} kcal · ${proteinTarget}g protein`, path: '/nutrition', color: '#4ade80' },
          { icon: TrendingUp, label: 'View Progress', sub: `+${clientData.targetWeight - clientData.weight}kg to goal`, path: '/progress', color: '#60a5fa' },
          { icon: MessageCircle, label: 'AI Coach', sub: 'Ask anything anytime', path: '/chat', color: '#fbbf24' },
        ].map(({ icon: Icon, label, sub, path, color }) => (
          <button key={label} onClick={() => navigate(path)}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', display: 'flex', gap: 14, alignItems: 'center' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = color + '66'; e.currentTarget.style.background = 'var(--bg-card-hover)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg-card)'; }}>
            <div style={{ width: 42, height: 42, background: color + '18', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={18} color={color} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }}>{label}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{sub}</div>
            </div>
            <ArrowRight size={14} color="var(--text-muted)" style={{ marginLeft: 'auto' }} />
          </button>
        ))}
      </div>
    </div>
  );
}
