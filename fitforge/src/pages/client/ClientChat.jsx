import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Send, Zap, Dumbbell, Apple, TrendingUp, RefreshCw } from 'lucide-react';

const QUICK_PROMPTS = [
  { icon: Dumbbell, label: 'Form tips for bench press', msg: 'Give me tips on proper bench press form and common mistakes to avoid.' },
  { icon: Apple, label: "What to eat pre-workout", msg: 'What should I eat 60-90 minutes before my workout for maximum performance?' },
  { icon: TrendingUp, label: 'Why am I not gaining muscle?', msg: "I've been training for 6 weeks but not gaining much muscle. What could be the reason?" },
  { icon: Zap, label: 'Best recovery tips', msg: 'What are the best recovery strategies after an intense push day?' },
];

function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: 4, padding: '12px 16px', alignItems: 'center' }}>
      {[0,1,2].map(i => (
        <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)', animation: 'bounce 1.2s ease infinite', animationDelay: `${i * 0.2}s`, opacity: 0.7 }} />
      ))}
      <style>{`@keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-6px)} }`}</style>
    </div>
  );
}

export default function ClientChat() {
  const { chatMessages, addChatMessage, clientData } = useApp();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, loading]);

  const SYSTEM_PROMPT = `You are an expert AI fitness coach inside the FitForge app. 
You are coaching ${clientData.name}, a ${clientData.age}-year-old ${clientData.fitnessLevel} level athlete.
Their goal is: ${clientData.goal}. Current weight: ${clientData.weight}kg, target: ${clientData.targetWeight}kg.
Their trainer is ${clientData.trainerName}.

You have deep knowledge of:
- Strength training, hypertrophy, powerlifting, calisthenics
- Sports nutrition, macros, meal timing, supplements
- Injury prevention, recovery, mobility
- Exercise science and programming principles

Be concise, practical, motivating and evidence-based. Use bullet points when listing things.
Address the user by first name occasionally. Keep responses focused and not too long.
If asked about their specific plan, refer to the PPL (Push/Pull/Legs) program they're on.`;

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', content: text };
    addChatMessage(userMsg);
    setInput('');
    setLoading(true);

    try {
      const history = chatMessages.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content }));
      history.push({ role: 'user', content: text });

      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: history,
        }),
      });

      const data = await res.json();
      const reply = data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again.";
      addChatMessage({ role: 'assistant', content: reply });
    } catch (err) {
      addChatMessage({ role: 'assistant', content: "I'm having trouble connecting right now. Please check your connection and try again." });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ marginBottom: 20, flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontFamily: "'Bebas Neue'", fontSize: 42, letterSpacing: '0.03em', marginBottom: 4 }}>
              AI <span className="gradient-text">Coach</span>
            </h1>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Powered by Claude · Knows your plan · Available 24/7</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'rgba(74,222,128,0.1)', border: '1px solid rgba(74,222,128,0.2)', borderRadius: 100 }}>
            <div style={{ width: 7, height: 7, background: '#4ade80', borderRadius: '50%', animation: 'pulse 2s ease infinite' }} />
            <span style={{ fontSize: 12, color: '#4ade80', fontWeight: 600 }}>Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {chatMessages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            {msg.role === 'assistant' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                <div style={{ width: 28, height: 28, background: 'var(--accent-dim)', border: '1px solid var(--border-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={13} color="var(--accent)" />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>AI Coach</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{msg.time}</span>
              </div>
            )}
            {msg.role === 'user' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{msg.time}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>You</span>
              </div>
            )}
            <div className={msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}
              style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
              <div style={{ width: 28, height: 28, background: 'var(--accent-dim)', border: '1px solid var(--border-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={13} color="var(--accent)" />
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>AI Coach</span>
            </div>
            <div className="chat-bubble-ai" style={{ padding: '4px 6px' }}>
              <TypingIndicator />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      {chatMessages.length <= 2 && (
        <div style={{ padding: '14px 0', flexShrink: 0 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Quick questions:</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {QUICK_PROMPTS.map(({ icon: Icon, label, msg }) => (
              <button key={label} onClick={() => sendMessage(msg)}
                style={{ padding: '8px 14px', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 100, fontSize: 12, color: 'var(--text-secondary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, transition: 'all 0.2s', fontFamily: "'DM Sans', sans-serif" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                <Icon size={12} /> {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{ paddingTop: 12, flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 10, background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 14, padding: '8px 8px 8px 16px', transition: 'border-color 0.2s' }}
          onFocusCapture={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onBlurCapture={e => e.currentTarget.style.borderColor = 'var(--border)'}>
          <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
            placeholder="Ask about workouts, nutrition, form, recovery..."
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', resize: 'none', fontSize: 14, lineHeight: 1.5, maxHeight: 120, minHeight: 24, padding: 0, color: 'var(--text-primary)', fontFamily: "'DM Sans', sans-serif", overflowY: 'auto' }}
            rows={1}
          />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading}
            style={{ width: 38, height: 38, borderRadius: 10, background: input.trim() && !loading ? 'var(--accent)' : 'var(--bg-card)', border: `1px solid ${input.trim() && !loading ? 'var(--accent)' : 'var(--border)'}`, cursor: input.trim() && !loading ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
            {loading ? <RefreshCw size={15} color="var(--text-muted)" style={{ animation: 'spin 1s linear infinite' }} /> : <Send size={15} color={input.trim() ? 'white' : 'var(--text-muted)'} />}
          </button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
          AI Coach knows your training plan and goals · Powered by Claude
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );
}
