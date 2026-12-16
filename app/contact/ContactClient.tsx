'use client';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';

const text = {
  mr: {
    title: 'संपर्क करा',
    intro: 'बातम्यांची माहिती, अभिप्राय, दुरुस्त्या किंवा जाहिरातविषयक चौकशीसाठी कृपया आमच्याशी संपर्क साधा.',
    email: 'ईमेल',
    location: 'ठिकाण',
    address: 'पुणे, महाराष्ट्र, भारत',
    reply: 'आम्ही २-३ कामकाजाच्या दिवसांत उत्तर देण्याचा प्रयत्न करतो.',
  },
  en: {
    title: 'Contact Us',
    intro: 'For news tips, feedback, corrections or advertising enquiries, please contact us.',
    email: 'Email',
    location: 'Location',
    address: 'Pune, Maharashtra, India',
    reply: 'We try to reply within 2-3 working days.',
  },
};

export default function ContactClient() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = text[language];

  return (
    <div style={{ minHeight: '100vh', background: '#6b6b6b', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px', fontFamily: "'Mukta', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=swap');`}</style>

      <div style={{ width: '100%', maxWidth: '812px', background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ background: 'linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%)', color: '#fff', padding: '24px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0 }}>{t.title}</h1>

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

        <div style={{ padding: '30px', color: '#333', fontSize: '18px', lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '26px' }}>
          <p style={{ margin: 0 }}>{t.intro}</p>
          <p style={{ margin: 0 }}>
            <strong>{t.email}: </strong>
            <a href="mailto:mahasahyadri.press@gmail.com" style={{ color: '#1e88d4', fontWeight: 700, textDecoration: 'none', wordBreak: 'break-all' }}>
              mahasahyadri.press@gmail.com
            </a>
          </p>
          <p style={{ margin: 0 }}><strong>{t.location}: </strong>{t.address}</p>
          <p style={{ margin: 0 }}>{t.reply}</p>
        </div>
      </div>
    </div>
  );
}