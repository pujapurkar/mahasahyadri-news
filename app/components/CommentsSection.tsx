'use client';
import { useState, useEffect } from 'react';
import { getRelativeTime } from '@/lib/utils';

interface Props {
  newsId: number;
  mode: 'admin' | 'user';
  language: 'mr' | 'en';
  title?: string;
}

export default function CommentsSection({ newsId, mode, language, title }: Props) {
  const [open, setOpen] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [userName, setUserName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const mr = language === 'mr';

  // comments + replies milakar total count
  const total = comments.reduce((n, c) => n + 1 + (c.Replies?.length || 0), 0);

  async function load() {
    const res = await fetch(`/api/comments?newsId=${newsId}`);
    const d = await res.json();
    if (d.status === 'OK') setComments(d.comments);
  }
  useEffect(() => { load(); }, [newsId]);

  async function send(text: string, parentId?: number) {
    if (!text.trim()) return false;
    if (mode === 'user' && !userName.trim()) {
      alert(mr ? 'कृपया तुमचे नाव टाका.' : 'Please enter your name.');
      return false;
    }
    let url = `/api/comments?newsId=${newsId}&commentText=${encodeURIComponent(text)}`;
    if (mode === 'user') url += `&userName=${encodeURIComponent(userName.trim())}`;
    if (parentId) url += `&parentId=${parentId}`;
    const res = await fetch(url, { method: 'POST' });
    const d = await res.json();
    if (d.status === 'OK') { await load(); return true; }
    alert(d.message);
    return false;
  }

  async function remove(id: number) {
    if (!confirm(mr ? 'ही प्रतिक्रिया हटवायची आहे का?' : 'Delete this comment?')) return;
    await fetch(`/api/comments?commentId=${id}`, { method: 'DELETE' });
    load();
  }

  const btn = { border: 'none', background: '#e3f2fd', color: '#1976d2', fontSize: 12, padding: '4px 10px', borderRadius: 6, cursor: 'pointer' } as const;
  const input = { padding: '8px 12px', fontSize: 13, borderRadius: 20, border: '1px solid #ddd', fontFamily: 'inherit' } as const;

  return (
    <>
      {/* Icon button (Back aur Share ke beech) */}
      <button
        onClick={() => setOpen(true)}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #d0e6f7', color: '#1e88d4', padding: '8px 16px', borderRadius: 20, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#27A4F3" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        {total}
      </button>

      {/* Popup */}
      {open && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{ background: '#fff', borderRadius: 12, width: '90%', maxWidth: 600, maxHeight: '80vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{mr ? 'प्रतिक्रिया' : 'Comments'}</div>
                {title && <div style={{ fontSize: 13, color: '#666', marginTop: 2 }}>{title}</div>}
              </div>
              <button onClick={() => setOpen(false)} style={{ border: 'none', background: 'transparent', fontSize: 20, cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ padding: '12px 16px', overflowY: 'auto', flex: 1 }}>
              {comments.length === 0 && (
                <div style={{ color: '#777' }}>{mr ? 'अजून कोणतीही प्रतिक्रिया नाही.' : 'No comments yet.'}</div>
              )}
              {comments.map(c => (
                <div key={c.CommentId} style={{ marginBottom: 12, padding: 10, background: '#f9f9f9', borderRadius: 8 }}>
                  <strong>{c.User}</strong>
                  <div style={{ marginTop: 4 }}>{c.Text}</div>
                  <div style={{ fontSize: 11, color: '#888', marginTop: 4 }}>{getRelativeTime(c.Date, language)}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                    <button style={btn} onClick={() => setReplyTo(replyTo === c.CommentId ? null : c.CommentId)}>
                      💬 {mr ? 'उत्तर द्या' : 'Reply'}
                    </button>
                    {mode === 'admin' && (
                      <button style={{ ...btn, background: '#ffebee', color: '#e53935' }} onClick={() => remove(c.CommentId)}>
                        🗑 {mr ? 'हटवा' : 'Delete'}
                      </button>
                    )}
                  </div>

                  {replyTo === c.CommentId && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <input
                        value={replyText}
                        onChange={e => setReplyText(e.target.value)}
                        placeholder={mr ? 'उत्तर लिहा...' : 'Write reply...'}
                        style={{ ...input, flex: 1 }}
                      />
                      <button
                        style={{ ...btn, background: '#27A4F3', color: '#fff', padding: '6px 14px', borderRadius: 16 }}
                        onClick={async () => { if (await send(replyText, c.CommentId)) { setReplyText(''); setReplyTo(null); } }}
                      >
                        {mr ? 'पाठवा' : 'Send'}
                      </button>
                    </div>
                  )}

                  {c.Replies?.map((r: any) => (
                    <div key={r.CommentId} style={{ marginLeft: 25, marginTop: 8, padding: 8, background: '#eef6ff', borderRadius: 6 }}>
                      <strong>{r.User}</strong>
                      <div>{r.Text}</div>
                      <div style={{ fontSize: 10, color: '#666' }}>{getRelativeTime(r.Date, language)}</div>
                      {mode === 'admin' && (
                        <button style={{ ...btn, background: 'transparent', color: '#e53935', padding: 0 }} onClick={() => remove(r.CommentId)}>🗑</button>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Neeche input */}
            <div style={{ borderTop: '1px solid #eee', padding: '10px 12px' }}>
              {mode === 'user' && (
                <input
                  value={userName}
                  onChange={e => setUserName(e.target.value)}
                  placeholder={mr ? 'तुमचे नाव...' : 'Your name...'}
                  style={{ ...input, width: '100%', marginBottom: 8 }}
                />
              )}
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  placeholder={mr ? 'तुमची प्रतिक्रिया लिहा...' : 'Write a comment...'}
                  style={{ ...input, flex: 1 }}
                />
                <button
                  onClick={async () => { if (await send(newComment)) setNewComment(''); }}
                  style={{ border: 'none', background: '#27A4F3', color: '#fff', padding: '8px 16px', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap' }}
                >
                  {mr ? 'पाठवा' : 'Send'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}