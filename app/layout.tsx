import "./globals.css";
import SectionHeader from "./portfolio/components/section-header";
import SectionFooter from "./portfolio/components/section-footer";
import SectionContent from "./portfolio/components/section-content";

export const metadata = {
  title: "My Portfolio",
  description: "A simple portfolio built with Next.js",
};

export default function RootLayout() {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-gray-50 text-gray-900">
        <div className="flex flex-col min-h-screen">
          <SectionHeader />
          <SectionContent />
          <SectionFooter />
        </div>
      </body>
    </html>
  );
}
