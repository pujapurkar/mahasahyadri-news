'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { formatDate, getCurrentDate } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

interface NewsDetail {
  Id: number;
  Title: string;
  Content: string;
  Author: string;
  PublishDate: string;
  CategoryName: string;
  Gallery: string[];
}
interface Category {
  CategoryId: number;
  CategoryName: string;
  NameMr: string;
  NameEn: string;
}

export default function ArticleClient({
  news,
  categories,
}: {
  news: NewsDetail;
  categories: Category[];
}) {
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language] || translations.en;

  const [translatedTitle, setTranslatedTitle] = useState('');
  const [translatedContent, setTranslatedContent] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [mainImage, setMainImage] = useState(news.Gallery?.[0] || '');
  const [activeImg, setActiveImg] = useState(0);

  const [feedbackModal, setFeedbackModal] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({ name: '', email: '', message: '' });
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  useEffect(() => {
    if (language === 'en') {
      translateNews(news.Title, news.Content);
    } else {
      setTranslatedTitle('');
      setTranslatedContent('');
    }
  }, [language, news]);

  async function translateNews(title: string, content: string) {
    setIsTranslating(true);
    try {
      const [titleRes, contentRes] = await Promise.all([
        fetch('/api/translateapi', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ texts: [title] }),
        }),
        fetch('/api/translateapi', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ texts: [content] }),
        }),
      ]);
      const [td, cd] = await Promise.all([titleRes.json(), contentRes.json()]);
      if (td.status === 'OK') setTranslatedTitle(td.results[0]);
      if (cd.status === 'OK') setTranslatedContent(cd.results[0]);
    } catch (err) {
      console.error('Translation error:', err);
    } finally {
      setIsTranslating(false);
    }
  }

  function setMainImg(src: string, idx: number) {
    setMainImage(src);
    setActiveImg(idx);
  }

  async function submitFeedback() {
    if (!feedbackForm.name.trim() || !feedbackForm.email.trim() || !feedbackForm.message.trim()) {
      alert(language === 'mr' ? 'कृपया सर्व माहिती भरा.' : 'Please fill all fields.');
      return;
    }
    setFeedbackLoading(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feedbackForm),
      });
      const d = await res.json();
      if (d.status === 'OK') {
        alert(language === 'mr' ? '✅ फीडबॅक यशस्वीरित्या पाठवला!' : '✅ Feedback submitted successfully!');
        setFeedbackModal(false);
        setFeedbackForm({ name: '', email: '', message: '' });
      } else {
        alert(language === 'mr' ? '❌ त्रुटी: ' + d.message : '❌ Error: ' + d.message);
      }
    } catch {
      alert(language === 'mr' ? 'काहीतरी चुकले!' : 'Something went wrong!');
    } finally {
      setFeedbackLoading(false);
    }
  }

  const footerYear =
    language === 'mr'
      ? new Date().getFullYear().toString().split('').map(d => ['०','१','२','३','४','५','६','७','८','९'][parseInt(d)]).join('')
      : new Date().getFullYear().toString();

  const cat = categories.find(c => c.CategoryName === news.CategoryName);
  const categoryLabel = language === 'mr' ? (cat?.NameMr || news.CategoryName) : (cat?.NameEn || news.CategoryName);

  return (
    <div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&family=Poppins:wght@300;400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Mukta', 'Poppins', sans-serif; background: #f5f7fa; }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .header { background: linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%); color: white; padding: 15px 0; box-shadow: 0 2px 10px rgba(39,164,243,0.3); }
        .back-link { color: #1e88d4; text-decoration: none; display: inline-block; margin: 20px 0 16px; font-weight: 600; font-size: 14px; }
        .back-link:hover { text-decoration: underline; }
        .news-card { background: white; border-radius: 16px; padding: 24px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); margin-bottom: 24px; }
        .news-title { font-size: 28px; font-weight: 700; margin-bottom: 12px; line-height: 1.3; color: #111; }
        .news-meta { color: #666; margin-bottom: 20px; font-size: 14px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .main-img { width: 100%; max-height: 500px; object-fit: cover; border-radius: 12px; margin-bottom: 20px; display: block; }
        .news-content { font-size: 18px; line-height: 1.8; color: #333; white-space: pre-wrap; }
        .gallery { margin-top: 24px; display: flex; gap: 12px; overflow-x: auto; padding-bottom: 10px; }
        .gallery img { height: 150px; width: 220px; border-radius: 8px; object-fit: cover; box-shadow: 0 2px 8px rgba(0,0,0,0.15); flex: 0 0 auto; cursor: pointer; transition: all 0.3s; }
        .gallery img:hover { transform: scale(1.05); box-shadow: 0 4px 12px rgba(0,0,0,0.25); }
        .gallery img.active { outline: 3px solid #27A4F3; }
        .footer { background: linear-gradient(135deg, #1d74bb 0%, #1665a8 100%); color: white; padding: 24px 0 18px; margin-top: 24px; font-size: 13px; }
        .footer-links { padding: 16px 0; display: flex; justify-content: space-between; align-items: flex-start; gap: 25px; flex-wrap: wrap; font-size: 15px; }
        .footer-links a { color: #fff; text-decoration: none; }
        .footer-col { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
        .footer-email { font-size: 15px; color: rgba(255,255,255,0.85); }
        @media (max-width: 640px) {
          .footer-links { flex-direction: column; align-items: flex-start; text-align: left; gap: 18px; }
          .footer-col { align-items: flex-start; gap: 8px; }
          .footer-email { font-size: 14px; word-break: break-all; }
        }
        @media (max-width: 768px) {
          .news-title { font-size: 22px; }
          .news-card { padding: 16px; }
          .main-img { max-height: 300px; }
          .gallery img { width: 150px; height: 100px; }
          .news-content { font-size: 16px; }
        }
      `}</style>

      {/* Header */}
      <div className="header">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ fontSize: '24px', fontWeight: 700, cursor: 'pointer' }} onClick={() => router.push('/user/dashboard')}>
              🏔️ {t.title}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
              <span>{getCurrentDate(language)}</span>
              <span>{language === 'mr' ? 'भाषा:' : 'Language:'}</span>
              <select
                value={language}
                onChange={e => setLanguage(e.target.value as 'mr' | 'en')}
                style={{ borderRadius: '6px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#000', padding: '2px 6px', cursor: 'pointer', outline: 'none', fontSize: '13px' }}
              >
                <option value="en">English</option>
                <option value="mr">मराठी</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <a href="/user/dashboard" className="back-link">
          &larr; {language === 'mr' ? 'परत मुख्यपृष्ठावर' : 'Back to Home'}
        </a>

        <article className="news-card">
          <h1 className="news-title">
            {isTranslating ? '⏳ Translating...' : (language === 'en' && translatedTitle ? translatedTitle : news.Title)}
          </h1>
          <div className="news-meta">
            <span>📅 {formatDate(news.PublishDate, language)}</span>
            <span>|</span>
            <span>👤 {news.Author}</span>
            <span>|</span>
            <span>🏷️ {categoryLabel}</span>
          </div>

          {mainImage && (
            <img
              src={mainImage}
              alt={news.Title}
              className="main-img"
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          )}

          <div
            className="news-content"
            dangerouslySetInnerHTML={{
              __html: language === 'en' && translatedContent ? translatedContent : news.Content,
            }}
          />

          {news.Gallery && news.Gallery.length > 1 && (
            <div className="gallery">
              {news.Gallery.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`${news.Title} - ${idx + 1}`}
                  className={activeImg === idx ? 'active' : ''}
                  onClick={() => setMainImg(src, idx)}
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              ))}
            </div>
          )}
        </article>
      </div>

      {/* Footer */}
      <div className="footer">
        <div className="container">
          <div className="footer-links">
            <a href="/about">{language === 'mr' ? 'आमच्याविषयी' : 'About Us'}</a>

            <div className="footer-col">
              <a href="mailto:mahasahyadri.press@gmail.com">{t.contact}</a>
              <span className="footer-email">
                {language === 'mr' ? 'ईमेल' : 'Email'}: mahasahyadri.press@gmail.com
              </span>
            </div>

            <div className="footer-col">
              <a href="#" onClick={e => { e.preventDefault(); setFeedbackModal(true); }} style={{ cursor: 'pointer' }}>
                {language === 'mr' ? 'फीडबॅक' : 'Feedback'}
              </a>
              <a
                href="#"
                onClick={e => { e.preventDefault(); setFeedbackModal(true); }}
                style={{
                  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px',
                  background: 'rgba(255,255,255,0.15)', padding: '9px 18px',
                  borderRadius: '20px', fontSize: '15px', fontWeight: 600,
                  border: '1px solid rgba(255,255,255,0.3)', transition: 'all 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                {language === 'mr' ? 'तुमची प्रतिक्रिया द्या' : 'Give your feedback'}
              </a>
            </div>

            <a href="/contact">{language === 'mr' ? 'संपर्क करा' : 'Contact Us'}</a>
            <a href="/privacy-policy">{language === 'mr' ? 'गोपनीयता धोरण' : 'Privacy Policy'}</a>
          </div>

          <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.7)', paddingBottom: '18px', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: '12px' }}>
            © {footerYear} {t.title}. {t.copyright}
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {feedbackModal && (
        <div
          style={{ display: 'flex', position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, justifyContent: 'center', alignItems: 'center', padding: '12px' }}
          onClick={() => setFeedbackModal(false)}
        >
          <div
            style={{ background: '#fff', borderRadius: '16px', width: '100%', maxWidth: '480px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ background: 'linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%)', color: '#fff', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '17px', fontWeight: 700 }}>📝 {language === 'mr' ? 'फीडबॅक' : 'Feedback'}</div>
                <div style={{ fontSize: '12px', opacity: 0.85, marginTop: '2px' }}>
                  {language === 'mr' ? 'तुमचा अभिप्राय आम्हाला द्या' : 'Share your feedback with us'}
                </div>
              </div>
              <button
                onClick={() => setFeedbackModal(false)}
                style={{ border: 'none', background: 'rgba(255,255,255,0.2)', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', fontSize: '18px', cursor: 'pointer' }}
              >✕</button>
            </div>

            <div style={{ padding: '18px 20px' }}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '5px', color: '#333' }}>
                  {language === 'mr' ? 'नाव' : 'Name'}
                </label>
                <input
                  type="text" value={feedbackForm.name}
                  onChange={e => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                  placeholder={language === 'mr' ? 'तुमचे नाव' : 'Your name'}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', fontFamily: 'inherit', outline: 'none' }}
                />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '5px', color: '#333' }}>
                  {language === 'mr' ? 'ईमेल' : 'Email'}
                </label>
                <input
                  type="email" value={feedbackForm.email}
                  onChange={e => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                  placeholder="your@email.com"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', fontFamily: 'inherit', outline: 'none' }}
                />
              </div>
              <div style={{ marginBottom: '18px' }}>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '13px', marginBottom: '5px', color: '#333' }}>
                  {language === 'mr' ? 'संदेश' : 'Message'}
                </label>
                <textarea
                  value={feedbackForm.message}
                  onChange={e => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                  placeholder={language === 'mr' ? 'तुमचा अभिप्राय येथे लिहा...' : 'Write your feedback here...'}
                  rows={4}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '14px', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}
                />
              </div>
              <button
                onClick={submitFeedback}
                disabled={feedbackLoading}
                style={{ width: '100%', padding: '12px', background: feedbackLoading ? '#90caf9' : 'linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%)', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: feedbackLoading ? 'not-allowed' : 'pointer' }}
              >
                {feedbackLoading ? (language === 'mr' ? 'पाठवत आहे...' : 'Sending...') : (language === 'mr' ? '✔ पाठवा' : '✔ Submit')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}