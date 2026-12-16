'use client';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';

const text = {
  mr: {
    title: 'गोपनीयता धोरण',
    updated: 'शेवटचे अद्यतन: डिसेंबर २०२६',
    intro: 'महासह्याद्री (mahasahyadri.com) तुमच्या गोपनीयतेचा आदर करते. आम्ही कोणती माहिती गोळा करतो आणि तिचा वापर कसा करतो, हे या धोरणात स्पष्ट केले आहे.',
    sections: [
      ['आम्ही गोळा करत असलेली माहिती', 'तुम्ही अभिप्राय किंवा प्रतिक्रिया पाठवता तेव्हा आम्ही तुमचे नाव आणि ईमेल गोळा करू शकतो. तसेच भेट दिलेली पाने, ब्राउझरचा प्रकार आणि अंदाजे ठिकाण यांसारखी सर्वसाधारण वापरविषयक माहितीही गोळा करू शकतो.'],
      ['माहितीचा वापर', 'अभिप्रायाला उत्तर देण्यासाठी, प्रतिक्रियांचे नियमन करण्यासाठी आणि आमचे संकेतस्थळ सुधारण्यासाठी आम्ही ही माहिती वापरतो. आम्ही तुमची वैयक्तिक माहिती विकत नाही.'],
    ],
    cookiesTitle: 'कुकीज आणि जाहिराती',
    cookiesBefore: 'Google सह इतर त्रयस्थ (third-party) विक्रेते, वापरकर्त्याने या आणि इतर संकेतस्थळांना पूर्वी दिलेल्या भेटींच्या आधारे जाहिराती दाखवण्यासाठी कुकीज वापरतात. Google च्या जाहिरात कुकीजमुळे Google आणि त्याचे भागीदार, तुम्ही आमच्या संकेतस्थळाला आणि/किंवा इंटरनेटवरील इतर संकेतस्थळांना दिलेल्या भेटींच्या आधारे तुम्हाला जाहिराती दाखवू शकतात. ',
    adsLink: 'Google Ads Settings',
    cookiesAfter: ' येथे जाऊन तुम्ही वैयक्तिकृत जाहिराती बंद करू शकता.',
    more: [
      ['त्रयस्थ संकेतस्थळांच्या लिंक्स', 'आमच्या संकेतस्थळावर इतर संकेतस्थळांच्या लिंक्स असू शकतात. त्यांच्या गोपनीयता पद्धतींसाठी आम्ही जबाबदार नाही.'],
      ['मुले', 'आमचे संकेतस्थळ १३ वर्षांखालील मुलांसाठी नाही आणि आम्ही जाणूनबुजून त्यांची माहिती गोळा करत नाही.'],
    ],
    contactTitle: 'संपर्क',
    contactText: 'या धोरणाबाबत प्रश्न असल्यास: ',
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    intro: 'MahaSahyadri (mahasahyadri.com) respects your privacy. This policy explains what information we collect and how we use it.',
    sections: [
      ['Information we collect', 'We may collect your name and email when you submit feedback or comments, and general usage data such as pages visited, browser type and approximate location.'],
      ['How we use it', 'We use this information to respond to feedback, moderate comments and improve our website. We do not sell your personal information.'],
    ],
    cookiesTitle: 'Cookies and advertising',
    cookiesBefore: "Third-party vendors, including Google, use cookies to serve ads based on a user's previous visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to our site and/or other sites on the Internet. You may opt out of personalized advertising by visiting ",
    adsLink: 'Google Ads Settings',
    cookiesAfter: '.',
    more: [
      ['Third-party links', 'Our site may contain links to other websites. We are not responsible for their privacy practices.'],
      ['Children', 'Our site is not directed to children under 13, and we do not knowingly collect their data.'],
    ],
    contactTitle: 'Contact',
    contactText: 'Questions about this policy: ',
  },
};

const h3 = { fontSize: '19px', fontWeight: 700, color: '#1e88d4', margin: '0 0 4px' };
const p = { margin: '0 0 22px' };
const link = { color: '#1e88d4', fontWeight: 700, textDecoration: 'none' };

export default function PrivacyClient() {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = text[language];

  const renderSection = ([heading, body]: string[]) => (
    <section key={heading}>
      <h3 style={h3}>{heading}</h3>
      <p style={p}>{body}</p>
    </section>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#6b6b6b', padding: '30px 12px', fontFamily: "'Mukta', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=swap');`}</style>

      <div style={{ maxWidth: '813px', margin: '0 auto', background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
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

        <div style={{ padding: '30px', color: '#333', fontSize: '18px', lineHeight: 2 }}>
          <p style={{ ...p, fontSize: '16px', color: '#888' }}>{t.updated}</p>
          <p style={p}>{t.intro}</p>

          {t.sections.map(renderSection)}

          <h3 style={h3}>{t.cookiesTitle}</h3>
          <p style={p}>
            {t.cookiesBefore}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={link}>
              {t.adsLink}
            </a>
            {t.cookiesAfter}
          </p>

          {t.more.map(renderSection)}

          <h3 style={h3}>{t.contactTitle}</h3>
          <p style={{ margin: 0 }}>
            {t.contactText}
            <a href="mailto:mahasahyadri.press@gmail.com" style={{ ...link, wordBreak: 'break-all' }}>
              mahasahyadri.press@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}