import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Plus, Trash2, Save, Copy, ChevronDown, ChevronUp, Dumbbell, Apple } from 'lucide-react';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const WORKOUT_TYPES = ['Push','Pull','Legs','Upper','Lower','Full Body','Cardio','HIIT','Rest'];
const MUSCLE_GROUPS = ['Chest','Back','Shoulders','Biceps','Triceps','Quads','Hamstrings','Glutes','Calves','Core','Full Body'];

const DEFAULT_EXERCISE = { name: '', sets: 3, reps: '10', rest: 60, muscle: 'Chest', notes: '' };

export default function TrainerPlanBuilder() {
  const { clients } = useApp();
  const [selectedClient, setSelectedClient] = useState(clients[0]?.id);
  const [tab, setTab] = useState('workout');
  const [expandedDay, setExpandedDay] = useState('Monday');
  const [plan, setPlan] = useState({
    Monday: { type: 'Push', exercises: [{ ...DEFAULT_EXERCISE, name: 'Bench Press', muscle: 'Chest' }] },
    Tuesday: { type: 'Pull', exercises: [{ ...DEFAULT_EXERCISE, name: 'Deadlift', muscle: 'Back' }] },
    Wednesday: { type: 'Rest', exercises: [] },
    Thursday: { type: 'Legs', exercises: [{ ...DEFAULT_EXERCISE, name: 'Squat', muscle: 'Quads' }] },
    Friday: { type: 'Push', exercises: [] },
    Saturday: { type: 'Pull', exercises: [] },
    Sunday: { type: 'Rest', exercises: [] },
  });
  const [meals, setMeals] = useState([
    { meal: 'Breakfast', time: '7:30 AM', name: '', cals: '', protein: '', carbs: '', fat: '', items: '' },
    { meal: 'Lunch', time: '1:00 PM', name: '', cals: '', protein: '', carbs: '', fat: '', items: '' },
    { meal: 'Pre-Workout', time: '4:30 PM', name: '', cals: '', protein: '', carbs: '', fat: '', items: '' },
    { meal: 'Dinner', time: '8:00 PM', name: '', cals: '', protein: '', carbs: '', fat: '', items: '' },
  ]);
  const [saved, setSaved] = useState(false);

  const addExercise = (day) => {
    setPlan(p => ({ ...p, [day]: { ...p[day], exercises: [...p[day].exercises, { ...DEFAULT_EXERCISE }] } }));
  };

  const updateExercise = (day, idx, field, value) => {
    setPlan(p => {
      const exs = [...p[day].exercises];
      exs[idx] = { ...exs[idx], [field]: value };
      return { ...p, [day]: { ...p[day], exercises: exs } };
    });
  };

  const removeExercise = (day, idx) => {
    setPlan(p => ({ ...p, [day]: { ...p[day], exercises: p[day].exercises.filter((_, i) => i !== idx) } }));
  };

  const setDayType = (day, type) => {
    setPlan(p => ({ ...p, [day]: { ...p[day], type } }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          Plan <span className="gradient-text">Builder</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Build weekly workout and nutrition plans for your clients</p>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)} style={{ width: 200 }}>
          {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <div className="tab-nav" style={{ marginLeft: 'auto' }}>
          <button className={`tab-btn ${tab === 'workout' ? 'active' : ''}`} onClick={() => setTab('workout')} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Dumbbell size={13} /> Workout
          </button>
          <button className={`tab-btn ${tab === 'nutrition' ? 'active' : ''}`} onClick={() => setTab('nutrition')} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Apple size={13} /> Nutrition
          </button>
        </div>
        <button className="btn-primary" onClick={handleSave} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Save size={14} /> {saved ? '✓ Saved!' : 'Save & Send Plan'}
        </button>
      </div>

      {tab === 'workout' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {DAYS.map(day => {
            const dayPlan = plan[day];
            const isExpanded = expandedDay === day;
            const isRest = dayPlan.type === 'Rest';

            return (
              <div key={day} className="workout-day" style={{ borderColor: isExpanded ? 'var(--border-accent)' : undefined }}>
                <div className="workout-day-header" style={{ cursor: 'pointer' }} onClick={() => setExpandedDay(isExpanded ? null : day)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: '0.04em', color: 'var(--text-primary)', minWidth: 100 }}>{day}</span>
                    <select value={dayPlan.type} onClick={e => e.stopPropagation()} onChange={e => setDayType(day, e.target.value)} style={{ width: 130, fontSize: 12, padding: '5px 10px' }}>
                      {WORKOUT_TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                    {!isRest && <span className="badge badge-orange">{dayPlan.exercises.length} exercises</span>}
                    {isRest && <span className="badge badge-gray">Rest / Recovery</span>}
                  </div>
                  {isExpanded ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
                </div>

                {isExpanded && !isRest && (
                  <div>
                    {dayPlan.exercises.map((ex, idx) => (
                      <div key={idx} className="exercise-item">
                        <div style={{ width: 24, height: 24, background: 'var(--accent-dim)', border: '1px solid var(--border-accent)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'var(--accent)', flexShrink: 0 }}>{idx + 1}</div>
                        <input placeholder="Exercise name" value={ex.name} onChange={e => updateExercise(day, idx, 'name', e.target.value)} style={{ flex: 2 }} />
                        <div style={{ display: 'flex', gap: 6, flex: 3 }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Sets</div>
                            <input type="number" value={ex.sets} onChange={e => updateExercise(day, idx, 'sets', e.target.value)} style={{ textAlign: 'center' }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Reps</div>
                            <input value={ex.reps} onChange={e => updateExercise(day, idx, 'reps', e.target.value)} style={{ textAlign: 'center' }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Rest (s)</div>
                            <input type="number" value={ex.rest} onChange={e => updateExercise(day, idx, 'rest', e.target.value)} style={{ textAlign: 'center' }} />
                          </div>
                          <div style={{ flex: 1.5 }}>
                            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>Muscle</div>
                            <select value={ex.muscle} onChange={e => updateExercise(day, idx, 'muscle', e.target.value)}>
                              {MUSCLE_GROUPS.map(m => <option key={m}>{m}</option>)}
                            </select>
                          </div>
                        </div>
                        <button onClick={() => removeExercise(day, idx)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f87171', padding: 6, borderRadius: 6, display: 'flex' }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                    <div style={{ padding: '12px 18px' }}>
                      <button onClick={() => addExercise(day)} className="btn-ghost" style={{ fontSize: 13, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Plus size={13} /> Add Exercise
                      </button>
                    </div>
                  </div>
                )}
                {isExpanded && isRest && (
                  <div style={{ padding: '16px 18px' }}>
                    <textarea placeholder="Add recovery notes (stretching, foam rolling, sleep recommendations)..." style={{ minHeight: 70, resize: 'vertical' }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === 'nutrition' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, padding: '18px', background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)' }}>
            {[['Daily Calories', 'e.g. 2800', 'cals'], ['Protein Target', 'e.g. 175g', 'g'], ['Carbs Target', 'e.g. 300g', 'g']].map(([label, ph, unit]) => (
              <div key={label}>
                <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>{label}</label>
                <input placeholder={ph} />
              </div>
            ))}
          </div>

          {meals.map((meal, idx) => (
            <div key={meal.meal} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: '0.04em' }}>{meal.meal}</span>
                  <input value={meal.time} onChange={e => { const m = [...meals]; m[idx] = { ...m[idx], time: e.target.value }; setMeals(m); }} style={{ width: 90, fontSize: 12, padding: '5px 10px' }} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
                {[['Meal name', 'name', 'flex'], ['Calories', 'cals', ''], ['Protein (g)', 'protein', ''], ['Carbs (g)', 'carbs', ''], ['Fat (g)', 'fat', '']].map(([label, field]) => (
                  <div key={field}>
                    <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>{label}</label>
                    <input value={meal[field]} placeholder={label} onChange={e => { const m = [...meals]; m[idx] = { ...m[idx], [field]: e.target.value }; setMeals(m); }} />
                  </div>
                ))}
              </div>
              <div>
                <label style={{ fontSize: 11, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Food items (comma separated)</label>
                <textarea value={meal.items} placeholder="200g chicken breast, 1 cup brown rice, broccoli..." onChange={e => { const m = [...meals]; m[idx] = { ...m[idx], items: e.target.value }; setMeals(m); }} style={{ minHeight: 60, resize: 'vertical' }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
