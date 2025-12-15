
import Navigation from "../../components/Navigation";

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
        <Navigation/>
        Layout
        {/* Your entire app's content (children) must go inside the <body> */}
        {children}
      </body>
    </html>
  );
}