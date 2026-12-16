// export const metadata = { title: 'Privacy Policy | MahaSahyadri' };

// export default function PrivacyPolicy() {
//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;700&display=swap');

//         * { margin: 0; padding: 0; box-sizing: border-box; }
//         body {
//           font-family: 'Mukta', 'Poppins', sans-serif;
//           background: #6b6b6b;
//           min-height: 100vh;
//           display: flex;
//           justify-content: center;
//           align-items: flex-start;
//           padding: 24px 16px;
//         }
//         .policy-card {
//           background: #fff;
//           border-radius: 16px;
//           width: 100%;
//           max-width: 650px;
//           overflow: hidden;
//           box-shadow: 0 20px 60px rgba(0,0,0,0.3);
//         }
//         .policy-header {
//           background: linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%);
//           color: #fff;
//           padding: 22px 24px;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }
//         .policy-header h1 {
//           font-size: 20px;
//           font-weight: 700;
//         }
//         .policy-close {
//           color: #fff;
//           text-decoration: none;
//           font-size: 26px;
//           line-height: 1;
//         }
//         .policy-body {
//           padding: 24px;
//           line-height: 1.8;
//           font-size: 16px;
//           color: #333;
//         }
//         .policy-body p { margin-bottom: 18px; }
//         .policy-body p:last-child { margin-bottom: 0; }
//         .policy-body .updated {
//           font-size: 14px;
//           color: #888;
//         }
//         .policy-body h3 {
//           font-size: 17px;
//           font-weight: 700;
//           color: #1e88d4;
//           margin-bottom: 4px;
//         }
//         .policy-body a {
//           color: #1e88d4;
//           font-weight: 600;
//           text-decoration: none;
//         }
//         .policy-body a:hover { text-decoration: underline; }
//       `}</style>

//       <div className="policy-card">
//         <div className="policy-header">
//           <h1>Privacy Policy</h1>
//           <a href="/" className="policy-close" aria-label="Close">×</a>
//         </div>

//         <div className="policy-body">
//           <p className="updated">Last updated: December 2026</p>

//           <p>
//             MahaSahyadri (mahasahyadri.com) respects your privacy. This policy explains what
//             information we collect and how we use it.
//           </p>

//           <h3>Information we collect</h3>
//           <p>
//             We may collect your name and email when you submit feedback or comments, and general
//             usage data such as pages visited, browser type and approximate location.
//           </p>

//           <h3>How we use it</h3>
//           <p>
//             We use this information to respond to feedback, moderate comments and improve our
//             website. We do not sell your personal information.
//           </p>

//           <h3>Cookies and advertising</h3>
//           <p>
//             Third-party vendors, including Google, use cookies to serve ads based on a user's
//             previous visits to this and other websites. Google's use of advertising cookies enables
//             it and its partners to serve ads to you based on your visit to our site and/or other
//             sites on the Internet. You may opt out of personalized advertising by visiting{' '}
//             <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
//               Google Ads Settings
//             </a>.
//           </p>

//           <h3>Third-party links</h3>
//           <p>
//             Our site may contain links to other websites. We are not responsible for their privacy
//             practices.
//           </p>

//           <h3>Children</h3>
//           <p>
//             Our site is not directed to children under 13, and we do not knowingly collect their
//             data.
//           </p>

//           <h3>Contact</h3>
//           <p>
//             Questions about this policy:{' '}
//             <a href="mailto:mahasahyadri.press@gmail.com">mahasahyadri.press@gmail.com</a>
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }


import type { Metadata } from 'next';
import PrivacyClient from './PrivacyClient';

export const metadata: Metadata = {
  title: 'Privacy Policy | MahaSahyadri',
};

export default function PrivacyPolicyPage() {
  return <PrivacyClient />;
}