import "./globals.css";

export const metadata = {
  title: "Maulana | Data & Automation Portfolio",
  description: "Portfolio of data analytics, data science, visualization, and n8n workflow automation projects."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}