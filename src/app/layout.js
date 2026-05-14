import './globals.css';

export const metadata = {
  title: 'Peblo — AI Notes Workspace',
  description: 'A playful, AI-powered workspace for capturing ideas, organizing thoughts, and boosting productivity.',
  keywords: ['notes', 'ai', 'workspace', 'productivity', 'peblo'],
  openGraph: {
    title: 'Peblo — AI Notes Workspace',
    description: 'A playful, AI-powered workspace for capturing ideas.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
