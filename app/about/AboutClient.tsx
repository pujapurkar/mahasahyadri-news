'use client';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function AboutClient() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  return (
    <div style={{ minHeight: '100vh', background: '#6b6b6b', padding: '30px 12px', fontFamily: "'Mukta', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=swap');`}</style>

      <div style={{ maxWidth: '813px', margin: '0 auto', background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ background: 'linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%)', color: '#fff', padding: '24px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>{t.aboutModalTitle}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <select
              value={language}
              onChange={e => setLanguage(e.target.value as 'en' | 'mr')}
              aria-label="Language"
              style={{ padding: '5px 8px', borderRadius: '6px', border: '1px solid #ccc', background: '#fff', color: '#000', cursor: 'pointer' }}
            >
              <option value="en">English</option>
              <option value="mr">मराठी</option>
            </select>
            <button
              onClick={() => router.push('/user/dashboard')}
              aria-label="Close"
              style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '26px', cursor: 'pointer' }}
            >
              ×
            </button>
          </div>
        </div>

        <div style={{ padding: '30px', color: '#333', fontSize: '18px', lineHeight: 2 }}>
          {[t.aboutP1, t.aboutP2, t.aboutP3, t.aboutP4, t.aboutP5].map((para, i) => (
            <p key={i} style={{ margin: i === 4 ? 0 : '0 0 26px' }}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
}