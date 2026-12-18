import "./globals.css";

export const metadata = {
  title: "Anurag Pathak | Full-Stack Developer & DevOps Engineer",
  description: "Portfolio of Anurag Pathak - Full-Stack Developer & DevOps Engineer based in Lucknow, India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased selection:bg-purple-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}