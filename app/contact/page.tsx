// export const metadata = { title: 'Contact Us | MahaSahyadri' };

// export default function Contact() {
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
//           align-items: center;
//           padding: 16px;
//         }
//         .contact-card {
//           background: #fff;
//           border-radius: 16px;
//           width: 100%;
//           max-width: 650px;
//           overflow: hidden;
//           box-shadow: 0 20px 60px rgba(0,0,0,0.3);
//         }
//         .contact-header {
//           background: linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%);
//           color: #fff;
//           padding: 22px 24px;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }
//         .contact-header h1 {
//           font-size: 20px;
//           font-weight: 700;
//         }
//         .contact-close {
//           color: #fff;
//           text-decoration: none;
//           font-size: 26px;
//           line-height: 1;
//         }
//         .contact-body {
//           padding: 24px;
//           line-height: 1.8;
//           font-size: 16px;
//           color: #333;
//         }
//         .contact-body p { margin-bottom: 18px; }
//         .contact-body p:last-child { margin-bottom: 0; }
//         .contact-body a {
//           color: #1e88d4;
//           font-weight: 600;
//           text-decoration: none;
//         }
//         .contact-body a:hover { text-decoration: underline; }
//       `}</style>

//       <div className="contact-card">
//         <div className="contact-header">
//           <h1>Contact Us</h1>
//           <a href="/" className="contact-close" aria-label="Close">×</a>
//         </div>

//         <div className="contact-body">
//           <p>
//             For news tips, feedback, corrections or advertising enquiries, please contact us.
//           </p>
//           <p>
//             <strong>Email:</strong>{' '}
//             <a href="mailto:mahasahyadri.press@gmail.com">mahasahyadri.press@gmail.com</a>
//           </p>
//           <p>
//             <strong>Location:</strong> Pune, Maharashtra, India
//           </p>
//           <p>
//             We try to reply within 2-3 working days.
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }

import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us | MahaSahyadri',
};

export default function ContactPage() {
  return <ContactClient />;
}