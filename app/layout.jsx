export const metadata = {
  title: "Art Fraud Check",
  description: "Forgers recycle photographs and portraits. A quick check can raise a flag.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
