import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Check, Star, Users, Dumbbell, Apple, MessageCircle, TrendingUp, Video, Bell } from 'lucide-react';

const FEATURES = [
  { icon: Dumbbell, title: 'Custom Workout Plans', desc: 'Trainer-built weekly programs tailored to your goals, with sets, reps & rest times.' },
  { icon: Apple, title: 'Personalized Nutrition', desc: 'Daily meal plans with macros calculated for your body and objective.' },
  { icon: Video, title: 'Video Explanations', desc: 'Every exercise comes with a video demo so you never do it wrong.' },
  { icon: MessageCircle, title: 'AI Coach 24/7', desc: 'Ask anything — form tips, substitutions, motivation — the AI coach never sleeps.' },
  { icon: Bell, title: 'Smart Reminders', desc: 'Workout, meal and hydration reminders that keep you accountable.' },
  { icon: TrendingUp, title: 'Progress Tracking', desc: 'Track weight, body composition and performance week over week.' },
];

const PLANS = [
  { name: 'Self-Guided', price: '₹499', per: '/mo', color: '#3a3a3a', features: ['AI Coach chatbot', 'Standard workout templates', 'Basic meal guidance', 'Progress tracking'], cta: 'Start Free', popular: false },
  { name: 'Virtual PT', price: '₹1,999', per: '/mo', color: 'var(--accent)', features: ['Everything in Self-Guided', 'Trainer-built custom plan', 'Weekly plan updates', 'Video exercise library', 'Direct trainer messaging', 'Priority AI responses'], cta: 'Get Started', popular: true },
  { name: 'In-Person PT', price: '₹5,999', per: '/mo', color: '#3a3a3a', features: ['Everything in Virtual PT', '4 in-person sessions/mo', 'Real-time form correction', 'Supplement guidance', 'Dedicated trainer hotline'], cta: 'Book a Call', popular: false },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', minHeight: '100vh', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 40px', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: 'var(--accent)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontFamily: "'Bebas Neue'", fontSize: 24, letterSpacing: '0.06em' }}>FITFORGE</span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn-ghost" onClick={() => navigate('/auth')}>Login</button>
          <button className="btn-primary" onClick={() => navigate('/auth')}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '100px 40px 80px', maxWidth: 800, margin: '0 auto' }}>
        <div className="badge badge-orange" style={{ marginBottom: 20, display: 'inline-flex' }}>
          <Zap size={10} /> Virtual Personal Training Platform
        </div>
        <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 'clamp(56px, 10vw, 100px)', letterSpacing: '0.03em', lineHeight: 0.95, marginBottom: 24 }}>
          YOUR TRAINER.<br />
          <span className="gradient-text">YOUR RULES.</span><br />
          HALF THE PRICE.
        </h1>
        <p style={{ fontSize: 18, color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7 }}>
          Get a trainer-built custom workout & diet plan, AI coaching 24/7, video exercise library and smart reminders — all in one platform.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" style={{ padding: '14px 32px', fontSize: 15 }} onClick={() => navigate('/auth')}>
            Start as Client
          </button>
          <button className="btn-ghost" style={{ padding: '14px 32px', fontSize: 15 }} onClick={() => navigate('/auth')}>
            Join as Trainer
          </button>
        </div>
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap' }}>
          {[['500+', 'Active Members'], ['50+', 'Expert Trainers'], ['4.9★', 'Average Rating']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 36, color: 'var(--accent)' }}>{val}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 40px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 48, marginBottom: 12 }}>EVERYTHING YOU NEED</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>Built for results. Designed for consistency.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card" style={{ padding: 24 }}>
              <div style={{ width: 44, height: 44, background: 'var(--accent-dim)', border: '1px solid var(--border-accent)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <Icon size={20} color="var(--accent)" />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '80px 40px', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h2 style={{ fontFamily: "'Bebas Neue'", fontSize: 48, marginBottom: 12 }}>SIMPLE PRICING</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>No hidden fees. Cancel anytime.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
          {PLANS.map(plan => (
            <div key={plan.name} style={{
              background: 'var(--bg-card)', border: `1px solid ${plan.popular ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 16, padding: 28, position: 'relative',
              transform: plan.popular ? 'scale(1.03)' : 'none',
            }}>
              {plan.popular && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--accent)', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: 100, textTransform: 'uppercase', letterSpacing: '0.08em', whiteSpace: 'nowrap' }}>
                  Most Popular
                </div>
              )}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{plan.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: 48, color: plan.popular ? 'var(--accent)' : 'var(--text-primary)' }}>{plan.price}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{plan.per}</span>
                </div>
              </div>
              <div style={{ marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <Check size={14} color="#4ade80" style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className={plan.popular ? 'btn-primary' : 'btn-ghost'} style={{ width: '100%' }} onClick={() => navigate('/auth')}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 12 }}>
          <Zap size={14} color="var(--accent)" />
          <span style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: '0.06em', color: 'var(--text-secondary)' }}>FITFORGE</span>
        </div>
        <p>© 2024 FitForge. All rights reserved. Built for serious athletes.</p>
      </footer>
    </div>
  );
}
