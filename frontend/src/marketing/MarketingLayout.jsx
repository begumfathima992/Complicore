import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './marketing.css';

/**
 * Wraps every marketing page. `.marketing-site` is the one class every
 * rule in marketing.css/theme.css is scoped under - the existing app
 * never renders this class, so none of this CSS (or the fonts it loads)
 * can reach it.
 */
export default function MarketingLayout({ children }) {
  return (
    <div className="marketing-site">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
