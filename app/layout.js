export const metadata = {
  title: 'Clock CLI',
  description: 'A clock that says hello every 10 seconds',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
