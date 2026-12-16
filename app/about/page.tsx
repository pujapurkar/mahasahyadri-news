import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata = { title: 'About Us | MahaSahyadri' };

export default function AboutPage() {
  return <AboutClient />;
}

// export default function About() {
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
//         .about-card {
//           background: #fff;
//           border-radius: 16px;
//           width: 100%;
//           max-width: 650px;
//           overflow: hidden;
//           box-shadow: 0 20px 60px rgba(0,0,0,0.3);
//         }
//         .about-header {
//           background: linear-gradient(135deg, #27A4F3 0%, #1e88d4 100%);
//           color: #fff;
//           padding: 22px 24px;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }
//         .about-header h1 {
//           font-size: 20px;
//           font-weight: 700;
//         }
//         .about-close {
//           color: #fff;
//           text-decoration: none;
//           font-size: 26px;
//           line-height: 1;
//         }
//         .about-body {
//           padding: 24px;
//           line-height: 1.8;
//           font-size: 16px;
//           color: #333;
//         }
//         .about-body p { margin-bottom: 22px; }
//         .about-body p:last-child { margin-bottom: 0; }
//       `}</style>

//       <div className="about-card">
//         <div className="about-header">
//           <h1>About MahaSahyadri</h1>
//           <a href="/" className="about-close" aria-label="Close">×</a>
//         </div>

//         <div className="about-body">
//           <p>
//             The vast heritage of Sahyadri and its rich natural culture inspired the creation of a
//             dedicated digital platform for all Sahyadri lovers — this is how 'MahaSahyadri' was
//             born. It is the go-to digital platform for trekkers, fort lovers, environmentalists
//             and nature enthusiasts of Maharashtra.
//           </p>

//           <p>
//             Sahyadri is not just a mountain range. It is the proud identity of Maharashtra and a
//             rich, indelible culture. The Sahyadri ranges originating from the Western Ghats are the
//             backbone of Marathi history. All happenings across these vast ranges will be available
//             under one roof through 'MahaSahyadri'.
//           </p>

//           <p>
//             Our goal — not just our effort — is to make 'MahaSahyadri' the trusted platform for
//             information on forts, mountain passes, forests, heritage structures, nature and
//             environment.
//           </p>

//           <p>
//             Our resolve is to bring the history of Sahyadri — witness to the valor of Chhatrapati
//             Shivaji Maharaj and the Mavlas — along with its present geography and cultural
//             happenings, to Sahyadri lovers in simple language.
//           </p>

//           <p>
//             MahaSahyadri will not merely be a repository of information, but an ongoing movement
//             dedicated to the conservation, art, history and adventure of Sahyadri. We humbly invite
//             you to join the MahaSahyadri family as a reader, writer or contributor.
//           </p>
//         </div>
//       </div>
//     </>
//   );
// }