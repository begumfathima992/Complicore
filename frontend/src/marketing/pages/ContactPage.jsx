import PricingPage from './PricingPage';

/**
 * Pricing and Contact were merged into one page (see PricingPage.jsx) -
 * /contact renders exactly the same page rather than its own content, so
 * existing links to /contact keep working with zero App.jsx/router
 * changes needed.
 */
export default function ContactPage() {
  return <PricingPage />;
}
