export const metadata = {
  title: "Vault self-service sandbox",
  description: "Shows which environment variable names are set. Never a value.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "2rem", maxWidth: 720 }}>{children}</body>
    </html>
  );
}
