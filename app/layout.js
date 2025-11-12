import "./globals.css";

export const metadata = {
  title: "FilmVault - Download Movies",
  description: "Download your favorite movies and TV shows",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
