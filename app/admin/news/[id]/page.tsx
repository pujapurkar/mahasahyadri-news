'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getMarathiDate, formatDate } from '@/lib/utils';
import { useLanguage } from '@/lib/LanguageContext';
import { getCurrentDate } from '@/lib/utils';
import { translations } from '@/lib/translations';
import CommentsSection from '@/app/components/CommentsSection';
interface NewsDetail {
  Id: number;
  Title: string;
  Content: string;
  Author: string;
  PublishDate: string;
  CategoryName: string;
  Gallery: string[];
}

export default function AdminNewsDetailPage() {

  const params = useParams();
  const id = params?.id;
  const router = useRouter();
  const { language, setLanguage } = useLanguage();

  const [translatedTitle, setTranslatedTitle] = useState('');
  const [translatedContent, setTranslatedContent] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  const [news, setNews] = useState<NewsDetail | null>(null);
  const [mainImage, setMainImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  // const [aboutModal, setAboutModal] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // const footerYear = new Date().getFullYear();

const t = translations[language] || translations.en;

const [feedbackModal, setFeedbackModal] = useState(false);
const [feedbackForm, setFeedbackForm] = useState({ name: '', email: '', message: '' });
const [feedbackLoading, setFeedbackLoading] = useState(false);

  useEffect(() => {

    if (id) {
      fetchNews();
    }
  }, [id]);

useEffect(() => {
  if (language === 'en' && news) {
    translateNews(news.Title, news.Content);
  } else {
    setTranslatedTitle('');
    setTranslatedContent('');
  }
}, [language, news]);

  async function fetchNews() {
    try {

      // 👇 admin parameter add
      const res = await fetch(`/api/news/${id}?admin=1`);

      const data = await res.json();

      if (data.status === 'OK') {

        setNews(data.data);

        if (data.data.Gallery?.length > 0) {
          setMainImage(data.data.Gallery[0]);
        }

      } else {
        router.push('/admin/dashboard');
      }

    } catch {
      router.push('/admin/dashboard');
    } finally {
      setLoading(false);
    }
  }

  async function translateNews(title: string, content: string) {
  setIsTranslating(true);
  try {
    const [titleRes, contentRes] = await Promise.all([
      fetch('/api/translateapi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: [title] })
      }),
      fetch('/api/translateapi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ texts: [content] })
      })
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

async function handleShare() {
  const url = window.location.origin + '/user/news/' + id;
  if (navigator.share) {
    try {
      await navigator.share({ title: news?.Title || '', text: news?.Title || '', url });
    } catch {
      // share cancel kela
    }
  } else {
    setShareOpen(o => !o);
  }
}

function shareTo(type: 'whatsapp' | 'facebook' | 'x' | 'copy') {
  const url = window.location.origin + '/user/news/' + id;
  const text = news?.Title || '';
  if (type === 'whatsapp') {
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
  } else if (type === 'facebook') {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  } else if (type === 'x') {
    window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
  } else {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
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
  
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh'
      }}>
        <div style={{ color: '#27A4F3', fontSize: '18px' }}>
        {language === 'mr' ? 'लोड होत आहे...' : 'Loading...'}
        </div>
      </div>
    );
  }

  if (!news) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>

        <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&family=Poppins:wght@300;400;500;600;700&display=swap');
      body { font-family: 'Mukta', 'Poppins', sans-serif; }
      * { box-sizing: border-box; }
      .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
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
    `}</style>
    

      {/* HEADER */}
      <div style={{
        background: 'linear-gradient(135deg,#27A4F3,#1e88d4)',
        color: 'white',
        padding: '15px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: 'auto',
          display: 'flex',
          justifyContent: 'space-between'
        }}>
          <div
            style={{ fontSize: '22px', fontWeight: 700, cursor: 'pointer' }}
            onClick={() => router.push('/admin/dashboard')}
          >
            🏔️ महासह्याद्री (Admin)
          </div>

          <div style={{
        fontSize: '13px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '4px'
      }}>
  <span style={{ whiteSpace: 'nowrap' }}>{getCurrentDate(language)}</span>
  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
    <span>{language === 'mr' ? 'भाषा:' : 'Language:'}</span>
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as 'mr' | 'en')}
      style={{
        padding: '4px',
        borderRadius: '5px',
        border: '1px solid #ccc',
        backgroundColor: '#fff',
        color: '#000',
        cursor: 'pointer',
        outline: 'none'
      }}
    >
      <option value="mr">मराठी</option>
      <option value="en">English</option>
    </select>
  </div>
</div>
        </div>
      </div>


      {/* MAIN CONTENT */}
      <div style={{ flex: 1 }}>
        <div style={{ maxWidth: '1200px', margin: 'auto', padding: '20px' }}>

          {/* BACK BUTTON */}
          <button
            onClick={() => router.push('/admin/dashboard')}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#1e88d4',
              cursor: 'pointer',
              fontWeight: 600,
              marginBottom: '15px'
            }}
          >
            ← {language === 'mr' ? 'ॲडमिन डॅशबोर्ड' : 'Admin Dashboard'}
          </button>


          {/* NEWS CARD */}
          <div style={{
            background: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
          }}>
            
           <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>
  {isTranslating ? '⏳ Translating...' : (language === 'en' && translatedTitle ? translatedTitle : news.Title)}
</h1>

            <div style={{
              color: '#666',
              marginBottom: '20px',
              fontSize: '16px'
            }}>
               📅 {formatDate(news.PublishDate, language)} |
              👤 {language === 'mr' ? news.Author : "Author"} |
             🏷️ {translations[language].allNews}
            </div>


            {mainImage && (
              <img
                src={mainImage}
                style={{
                  width: '100%',
                  maxHeight: '500px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  marginBottom: '20px'
                }}
              />
            )}


 <div
  style={{
    fontSize: '18px',
    lineHeight: '1.8',  
    whiteSpace: 'pre-wrap'
  }}
  dangerouslySetInnerHTML={{
    __html: language === 'en' && translatedContent ? translatedContent : news.Content
  }}
/>


            {/* GALLERY */}
            {news.Gallery && news.Gallery.length > 0 && (

              <div style={{
                marginTop: '20px',
                display: 'flex',
                gap: '10px',
                overflowX: 'auto'
              }}>

                {news.Gallery.map((src, idx) => (

                  <img
                    key={idx}
                    src={src}
                    onClick={() => setMainImg(src, idx)}
                    style={{
                      height: '120px',
                      width: '180px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      border: activeImg === idx ? '3px solid #27A4F3' : ''
                    }}
                  />

                ))}

              </div>

            )}

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px', marginTop: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => router.push('/admin/dashboard')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#1e88d4', border: '1px solid #1e88d4', color: '#fff', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  ← {language === 'mr' ? 'मागे जा' : 'Back'}
                </button>

              <CommentsSection newsId={news.Id} mode="admin" language={language as 'mr' | 'en'} title={news.Title} />
                <button
                  onClick={handleShare}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1px solid #d0e6f7', color: '#1e88d4', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                  {language === 'mr' ? 'शेअर करा' : 'Share'}
                </button>
              </div>

              {shareOpen && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <button onClick={() => shareTo('whatsapp')} style={{ border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, color: '#fff', background: '#25D366', fontFamily: 'inherit' }}>WhatsApp</button>
                  <button onClick={() => shareTo('facebook')} style={{ border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, color: '#fff', background: '#1877F2', fontFamily: 'inherit' }}>Facebook</button>
                  <button onClick={() => shareTo('x')} style={{ border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, color: '#fff', background: '#111', fontFamily: 'inherit' }}>X</button>
                  <button onClick={() => shareTo('copy')} style={{ border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, color: '#fff', background: '#607d8b', fontFamily: 'inherit' }}>
                    {copied ? (language === 'mr' ? '✓ कॉपी झाले' : '✓ Copied') : (language === 'mr' ? 'लिंक कॉपी करा' : 'Copy link')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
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