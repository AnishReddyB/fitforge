import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Info } from 'lucide-react';

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

const WATER_GLASSES = 8;

export default function ClientNutrition() {
  const { mealPlan } = useApp();
  const [activeDay, setActiveDay] = useState('Monday');
  const [waterDrank, setWaterDrank] = useState(5);
  const [checkedMeals, setCheckedMeals] = useState({});

  const meals = mealPlan[activeDay] || mealPlan['Monday'];
  const totalCals = meals.reduce((a, m) => a + m.cals, 0);
  const totalProtein = meals.reduce((a, m) => a + m.protein, 0);
  const totalCarbs = meals.reduce((a, m) => a + m.carbs, 0);
  const totalFat = meals.reduce((a, m) => a + m.fat, 0);

  const checkedCount = Object.values(checkedMeals).filter(Boolean).length;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
          Nutrition <span className="gradient-text">Plan</span>
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Trainer-crafted meals to fuel your training and recovery</p>
      </div>

      {/* Day tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 24, overflowX: 'auto', paddingBottom: 4 }}>
        {DAYS.map(day => (
          <button key={day} onClick={() => setActiveDay(day)}
            style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${activeDay === day ? 'var(--accent)' : 'var(--border)'}`, background: activeDay === day ? 'var(--accent-dim)' : 'var(--bg-card)', color: activeDay === day ? 'var(--accent)' : 'var(--text-secondary)', fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s', flexShrink: 0 }}>
            {day.slice(0,3)}
          </button>
        ))}
      </div>

      {/* Macro overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Calories', value: totalCals, unit: 'kcal', target: 2900, color: '#f97316' },
          { label: 'Protein', value: totalProtein, unit: 'g', target: 175, color: '#60a5fa' },
          { label: 'Carbs', value: totalCarbs, unit: 'g', target: 320, color: '#4ade80' },
          { label: 'Fat', value: totalFat, unit: 'g', target: 80, color: '#fbbf24' },
        ].map(({ label, value, unit, target, color }) => (
          <div key={label} className="stat-card">
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color, marginBottom: 2 }}>{value}<span style={{ fontSize: 14, color: 'var(--text-muted)', marginLeft: 2 }}>{unit}</span></div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>/ {target} {unit}</div>
            <div className="progress-bar" style={{ height: 4 }}>
              <div className="progress-fill" style={{ width: `${Math.min(100, Math.round(value/target*100))}%`, background: color }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 20 }}>
        {/* Meals */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'center' }}>
            <h3 style={{ fontSize: 15, fontWeight: 600 }}>Meals for {activeDay}</h3>
            <span className="badge badge-green">{checkedCount}/{meals.length} logged</span>
          </div>
          {meals.map((meal, idx) => {
            const key = `${activeDay}-${meal.meal}`;
            const isChecked = !!checkedMeals[key];
            return (
              <div key={idx} style={{ marginBottom: 12, borderRadius: 12, border: `1px solid ${isChecked ? 'rgba(74,222,128,0.3)' : 'var(--border)'}`, background: isChecked ? 'rgba(74,222,128,0.04)' : 'var(--bg-card)', overflow: 'hidden', transition: 'all 0.2s' }}>
                <div style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 3 }}>
                        <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: '0.03em' }}>{meal.meal}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{meal.time}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{meal.name}</div>
                    </div>
                    <button onClick={() => setCheckedMeals(p => ({ ...p, [key]: !p[key] }))}
                      style={{ padding: '7px 14px', borderRadius: 8, border: `1px solid ${isChecked ? 'rgba(74,222,128,0.4)' : 'var(--border)'}`, background: isChecked ? 'rgba(74,222,128,0.12)' : 'transparent', color: isChecked ? '#4ade80' : 'var(--text-muted)', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.2s' }}>
                      <Check size={12} /> {isChecked ? 'Logged' : 'Log Meal'}
                    </button>
                  </div>

                  {/* Macros row */}
                  <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                    {[['Cals', meal.cals, 'kcal', '#f97316'], ['Protein', meal.protein, 'g', '#60a5fa'], ['Carbs', meal.carbs, 'g', '#4ade80'], ['Fat', meal.fat, 'g', '#fbbf24']].map(([label, val, unit, color]) => (
                      <div key={label} style={{ background: 'var(--bg-secondary)', borderRadius: 8, padding: '6px 10px', flex: 1, textAlign: 'center' }}>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{label}</div>
                        <div style={{ fontSize: 14, fontWeight: 600, color }}>{val}<span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{unit}</span></div>
                      </div>
                    ))}
                  </div>

                  {/* Food items */}
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {meal.items?.map((item, i) => (
                      <span key={i} className="badge badge-gray" style={{ fontSize: 11 }}>{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Water tracker + notes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ padding: 20, textAlign: 'center' }}>
            <h4 style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Water Intake</h4>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 42, color: '#60a5fa', marginBottom: 4 }}>{waterDrank}L</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Target: 3L / day</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6, marginBottom: 16 }}>
              {Array.from({ length: WATER_GLASSES }).map((_, i) => (
                <button key={i} onClick={() => setWaterDrank(i < waterDrank ? i : i + 1 > waterDrank ? i + 1 : waterDrank)}
                  style={{ height: 36, borderRadius: 8, border: `1px solid ${i < waterDrank * 8 / 3 ? '#60a5fa44' : 'var(--border)'}`, background: i < Math.round(waterDrank * 8 / 3) ? 'rgba(96,165,250,0.15)' : 'var(--bg-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transition: 'all 0.2s' }}>
                  💧
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
              <button onClick={() => setWaterDrank(Math.max(0, waterDrank - 0.25))} className="btn-ghost" style={{ padding: '6px 12px', fontSize: 16 }}>−</button>
              <button onClick={() => setWaterDrank(Math.min(4, waterDrank + 0.25))} className="btn-primary" style={{ padding: '6px 12px', fontSize: 16 }}>+</button>
            </div>
          </div>

          <div className="card" style={{ padding: 18 }}>
            <h4 style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Trainer Note</h4>
            <div style={{ padding: '12px', background: 'var(--bg-secondary)', borderRadius: 8, borderLeft: '3px solid var(--accent)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Eat your pre-workout meal 60–90 minutes before training. Don't skip it — it directly affects your performance.
            </div>
          </div>

          <div className="card" style={{ padding: 18 }}>
            <h4 style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Daily Progress</h4>
            {[['Meals logged', `${checkedCount}/${meals.length}`], ['Calories', `${totalCals} kcal`], ['Protein', `${totalProtein}g`], ['Water', `${waterDrank}L`]].map(([l,v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{l}</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
