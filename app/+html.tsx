import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

const css = `
html, body, #root { height: 100%; background-color: #0B0B14; }
body { margin: 0; overflow: hidden; -webkit-font-smoothing: antialiased; }
* { box-sizing: border-box; }
::selection { background: rgba(139, 92, 246, 0.35); color: #FFFFFF; }
a { color: inherit; text-decoration: none; }
:focus-visible { outline: 2px solid #8B5CF6; outline-offset: 3px; border-radius: 8px; }
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: #0B0B14; }
::-webkit-scrollbar-thumb { background: #26263c; border-radius: 999px; border: 2px solid #0B0B14; }
::-webkit-scrollbar-thumb:hover { background: #34344f; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
`;

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <meta name="theme-color" content="#0B0B14" />
        <title>Creator Studio AI</title>
        <meta
          name="description"
          content="Creator Studio AI helps creators write captions, hashtags, reel scripts and local ads in seven languages, then plan every post on one content calendar."
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
