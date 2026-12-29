import './globals.css';

export const metadata = {
  title: 'The Place of Pentecost — A Generation Ablaze',
  description:
    'Join 800+ young believers at The Place of Pentecost — a generation learning the Word, praying together, and taking the gospel to the streets. This is the generation that seeks His face.',
  keywords: 'Place of Pentecost, revival, youth ministry, Nigeria, evangelism, Jesus, worship, Enoch Babarinde',
  openGraph: {
    title: 'The Place of Pentecost — A Generation Ablaze',
    description: 'Join the movement. 800+ young believers taking the gospel to every corner.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="icon" href="/logo-gen.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
