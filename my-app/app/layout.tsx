import Navigation from "@/components/Navigation";
import TestAntd from "@/components/TestAntd";
import "./globals.css";

// app/layout.tsx - Correct structure
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // There should be only ONE <html> tag at this top level
    <html lang="en">
      <body>
        <Navigation />
        <TestAntd/>
        {/* <AntForm /> */}
        Layout
        {/* Your entire app's content (children) must go inside the <body> */}
        {children}
      </body>
    </html>
  );
}