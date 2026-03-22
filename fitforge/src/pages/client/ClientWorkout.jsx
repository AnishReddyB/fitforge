import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Play, Pause, RotateCcw, Check, ChevronLeft, ChevronRight, ExternalLink, Timer, Dumbbell } from 'lucide-react';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function ClientWorkout() {
  const { weeklyPlan, activeDay, setActiveDay, completedWorkouts, toggleExerciseDone } = useApp();
  const [restTimer, setRestTimer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const intervalRef = useRef(null);

  const dayIndex = DAYS.indexOf(activeDay);
  const plan = weeklyPlan[activeDay];
  const exercises = plan?.exercises || [];
  const doneSets = completedWorkouts[activeDay] || {};
  const doneCount = Object.values(doneSets).filter(Boolean).length;
  const isRest = plan?.type === 'Rest';

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else {
      clearInterval(intervalRef.current);
      if (timeLeft === 0 && running) setRunning(false);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, timeLeft]);

  const startTimer = (seconds) => {
    setTimeLeft(seconds);
    setRunning(true);
  };

  const fmt = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 16 }}>
          Weekly <span className="gradient-text">Program</span>
        </h1>
        {/* Day tabs */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4 }}>
          {DAYS.map(day => {
            const p = weeklyPlan[day];
            const isActive = day === activeDay;
            const isDone = completedWorkouts[day] && Object.values(completedWorkouts[day]).some(Boolean);
            return (
              <button key={day} onClick={() => setActiveDay(day)}
                style={{ padding: '8px 14px', borderRadius: 8, border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`, background: isActive ? 'var(--accent-dim)' : 'var(--bg-card)', color: isActive ? 'var(--accent)' : 'var(--text-secondary)', fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 }}>
                {day.slice(0,3)}
                <span style={{ display: 'block', fontSize: 10, fontWeight: 400, color: isActive ? 'var(--accent)' : p?.type === 'Rest' ? 'var(--text-muted)' : '#4ade80', marginTop: 1 }}>{p?.type}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isRest ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>🧘</div>
          <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 36, marginBottom: 12 }}>Rest & Recovery Day</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 400, margin: '0 auto', lineHeight: 1.7 }}>Today is about recovery. Stretch, foam roll, sleep 8+ hours, and hydrate well. Your muscles grow during rest, not during training.</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
            {['10min stretch', '20min walk', 'Foam rolling', '3L water'].map(item => (
              <span key={item} className="badge badge-green">{item}</span>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
          {/* Exercises */}
          <div>
            {/* Progress */}
            <div className="card-accent" style={{ padding: 18, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{plan?.type} Day · {activeDay}</span>
                <span style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 600 }}>{doneCount}/{exercises.length}</span>
              </div>
              <div className="progress-bar" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${exercises.length > 0 ? (doneCount/exercises.length)*100 : 0}%` }} />
              </div>
              {doneCount === exercises.length && exercises.length > 0 && (
                <div style={{ textAlign: 'center', padding: '14px 0 4px', color: '#4ade80', fontWeight: 600, fontSize: 14 }}>
                  🎉 Workout complete! Great work!
                </div>
              )}
            </div>

            {exercises.map((ex, idx) => {
              const done = !!doneSets[ex.name];
              return (
                <div key={idx} style={{ marginBottom: 10, borderRadius: 12, border: `1px solid ${done ? 'rgba(74,222,128,0.3)' : activeVideo === idx ? 'var(--accent)' : 'var(--border)'}`, background: done ? 'rgba(74,222,128,0.04)' : 'var(--bg-card)', overflow: 'hidden', transition: 'all 0.2s' }}>
                  <div style={{ padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                    {/* Number */}
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: done ? 'rgba(74,222,128,0.15)' : 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: done ? '#4ade80' : 'var(--accent)', flexShrink: 0 }}>
                      {done ? <Check size={14} /> : idx + 1}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                        <span style={{ fontSize: 15, fontWeight: 600, color: done ? '#4ade80' : 'var(--text-primary)' }}>{ex.name}</span>
                        <span className="badge badge-gray" style={{ fontSize: 10 }}>{ex.muscle}</span>
                      </div>
                      <div style={{ display: 'flex', gap: 14 }}>
                        <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>{ex.sets} × {ex.reps}</span>
                        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Rest: {ex.rest}s</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => { startTimer(ex.rest); }}
                        className="btn-ghost" style={{ padding: '6px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Timer size={12} /> Timer
                      </button>
                      <button onClick={() => setActiveVideo(activeVideo === idx ? null : idx)}
                        className="btn-ghost" style={{ padding: '6px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Play size={12} /> Demo
                      </button>
                      <button onClick={() => toggleExerciseDone(activeDay, ex.name)}
                        style={{ padding: '6px 12px', borderRadius: 8, border: `1px solid ${done ? 'rgba(74,222,128,0.3)' : 'var(--border)'}`, background: done ? 'rgba(74,222,128,0.12)' : 'transparent', color: done ? '#4ade80' : 'var(--text-secondary)', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, transition: 'all 0.2s' }}>
                        <Check size={12} /> {done ? 'Done' : 'Mark Done'}
                      </button>
                    </div>
                  </div>

                  {/* Video embed */}
                  {activeVideo === idx && ex.videoId && (
                    <div style={{ padding: '0 18px 16px' }}>
                      <iframe
                        width="100%" height="220" style={{ borderRadius: 10, border: 'none' }}
                        src={`https://www.youtube.com/embed/${ex.videoId}?autoplay=0`}
                        title={ex.name} allowFullScreen
                      />
                      <div style={{ marginTop: 6, display: 'flex', justifyContent: 'flex-end' }}>
                        <a href={`https://youtube.com/watch?v=${ex.videoId}`} target="_blank" rel="noopener noreferrer"
                          style={{ fontSize: 11, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4, textDecoration: 'none' }}>
                          Open in YouTube <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sidebar — Rest timer + summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Rest timer */}
            <div className="card" style={{ padding: 22, textAlign: 'center' }}>
              <h4 style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Rest Timer</h4>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 56, letterSpacing: '0.04em', color: running ? 'var(--accent)' : 'var(--text-primary)', marginBottom: 16 }}>
                {fmt(timeLeft)}
              </div>
              {/* SVG ring */}
              <svg width="100" height="100" style={{ display: 'block', margin: '0 auto 16px', transform: 'rotate(-90deg)' }}>
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="6" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent)" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - (restTimer ? (restTimer - timeLeft) / restTimer : 0))}`}
                  strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
              </svg>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 14 }}>
                {[30, 60, 90, 120].map(s => (
                  <button key={s} onClick={() => { setRestTimer(s); startTimer(s); }}
                    className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>{s}s</button>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button onClick={() => setRunning(!running)} className="btn-primary" style={{ padding: '8px 18px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {running ? <><Pause size={13} /> Pause</> : <><Play size={13} /> Resume</>}
                </button>
                <button onClick={() => { setRunning(false); setTimeLeft(0); }} className="btn-ghost" style={{ padding: '8px 12px' }}>
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            {/* Workout summary */}
            <div className="card" style={{ padding: 18 }}>
              <h4 style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Session Summary</h4>
              {[
                ['Exercises', `${exercises.length}`],
                ['Total Sets', `${exercises.reduce((a, e) => a + Number(e.sets), 0)}`],
                ['Est. Duration', `${Math.round(exercises.reduce((a, e) => a + (e.sets * 2 + e.rest / 60 * e.sets), 0))} min`],
                ['Type', plan?.type],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
