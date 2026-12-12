// import type { Metadata } from 'next';
// import './globals.css';
// import { LanguageProvider } from '@/lib/LanguageContext';

// export const metadata: Metadata = {
//   title: 'महासह्याद्री',
//   description: 'सह्याद्री निसर्ग बातम्या — पर्वत, प्रवास, संस्कृती आणि निसर्गाच्या बातम्या.',
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="mr">
//       <head>
//         <link
//           href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Poppins:wght@300;400;500;600;700&display=swap"
//           rel="stylesheet"
//         />
//         <meta name="google-adsense-account" content="ca-pub-5969929365224938" />
//         <script 
//         async 
//         src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5969929365224938"
//         crossOrigin="anonymous"
//       ></script>
//       </head>
//       <body>
//   <LanguageProvider>
//     {children}
//   </LanguageProvider>
// </body>
//     </html>
//   );
// }

import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import { LanguageProvider } from '@/lib/LanguageContext';

export const metadata: Metadata = {
  title: 'महासह्याद्री',
  description: 'सह्याद्री निसर्ग बातम्या — पर्वत, प्रवास, संस्कृती आणि निसर्गाच्या बातम्या.',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieLang = (await cookies()).get('lang')?.value;
  const lang = cookieLang === 'en' ? 'en' : 'mr';

  return (
    <html lang={lang}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="google-adsense-account" content="ca-pub-5969929365224938" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5969929365224938"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <LanguageProvider initialLanguage={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}