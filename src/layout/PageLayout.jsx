import Header from "./header/Header";
import Footer from "./footer/Footer";
export default function PageLayout({ children }) {
  return (
    <>
      <Header />
      <main className="page-main">{children}</main>
      <Footer />
    </>
  );
}
