import FloatingButton from "../../components/layout/floating-button/FloatingButton";
import Footer from "../../components/layout/footer/Footer";
import Header from "../../components/layout/header/Header";
import NavItem from "../../components/layout/navbar/NavItem";
import FloatingCalculator from "../../components/layout/floating-calculator/FloatingCalculator";
import FloatingSnowToggle from "../../components/layout/floating-snow/FloatingSnowToggle";

export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <NavItem />
      <FloatingButton />
      <FloatingCalculator />
      <FloatingSnowToggle />
      {children}
      <Footer />
    </>
  );
}
