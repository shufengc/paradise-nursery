import { useState } from 'react';

import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

// App owns one piece of state: whether the visitor has pressed Get Started.
// False shows the landing page, true hands over to the product listing.
function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  const handleBackToLanding = () => {
    setShowProductList(false);
  };

  if (showProductList) {
    return <ProductList onHome={handleBackToLanding} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-overlay">
        <div className="landing-content">
          <h1 className="company-name">Paradise Nursery</h1>
          <p className="company-tagline">Where Green Meets Serenity</p>

          <button
            type="button"
            className="get-started-button"
            onClick={handleGetStarted}
          >
            Get Started
          </button>
        </div>

        <AboutUs />
      </div>
    </div>
  );
}

export default App;
