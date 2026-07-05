import { useEffect, useState } from "react";
import "./App.css";

const API =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

function App() {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);

  // Async Await
  const fetchCoins = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      setCoins(data);
      setFilteredCoins(data);
    } catch (error) {
      console.log(error);
    }
  };

  // .then()
  const fetchCoinsThen = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        setCoins(data);
        setFilteredCoins(data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchCoins(); // or fetchCoinsThen()
  }, []);

  const searchCoin = (value) => {
    const filtered = coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(value.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredCoins(filtered);
  };

  const sortByMarketCap = () => {
    const sorted = [...filteredCoins].sort(
      (a, b) => b.market_cap - a.market_cap
    );

    setFilteredCoins(sorted);
  };

  const sortByPercentage = () => {
    const sorted = [...filteredCoins].sort(
      (a, b) =>
        (b.price_change_percentage_24h ?? -Infinity) -
        (a.price_change_percentage_24h ?? -Infinity)
    );

    setFilteredCoins(sorted);
  };

  return (
    <div className="container">

      <div className="top">

        <input
          type="text"
          placeholder="Search By Name or Symbol"
          onChange={(e) => searchCoin(e.target.value)}
        />

        <button onClick={sortByMarketCap}>
          Sort By Mkt Cap
        </button>

        <button onClick={sortByPercentage}>
          Sort By % Change
        </button>

      </div>

      <table>
        <tbody>

          {filteredCoins.map((coin) => (
            <tr key={coin.id}>

              <td>
                <div className="coin">
                  <img src={coin.image} alt={coin.name} />
                  {coin.name}
                </div>
              </td>

              <td>{coin.symbol.toUpperCase()}</td>

              <td>${coin.current_price}</td>

              <td>${coin.total_volume.toLocaleString()}</td>

              <td
                className={
                  coin.price_change_percentage_24h >= 0
                    ? "green"
                    : "red"
                }
              >
                {coin.price_change_percentage_24h?.toFixed(2) ?? "N/A"}%
              </td>

              <td>
                Mkt Cap: $
                {coin.market_cap.toLocaleString()}
              </td>

            </tr>
          ))}

        </tbody>
      </table>
    </div>
  );
}

export default App;