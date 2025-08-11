import { useState, useEffect } from 'react';
import '../css/currencyrates.css';

const CurrencyRates = () => {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseCurrency = 'USD';
  const currenciesToShow = ['EUR', 'GBP', 'JPY', 'CAD', 'PHP'];

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://api.frankfurter.app/latest?from=${baseCurrency}`);
        if (!response.ok) throw new Error('Failed to fetch exchange rates');
        const data = await response.json();
        setRates(data.rates);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  if (loading) return <p>Loading exchange rates...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="currency-rates-widget">
      <h3>Exchange Rates (Base: {baseCurrency})</h3>
      <ul>
        {currenciesToShow.map((cur) => (
          <li key={cur}>
            {cur}: {rates[cur] ? rates[cur].toFixed(4) : 'N/A'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CurrencyRates;
