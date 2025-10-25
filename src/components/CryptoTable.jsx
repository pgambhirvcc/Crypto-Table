import React, { useEffect, useState } from "react";
import { CryptoRow } from "./CryptoRow";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets/?vs_currency=cad";

export const CryptoTable = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    getCoinData();
  }, []);

  const getCoinData = async () => {
    const data = await fetch(API_URL);
    const jsonData = await data.json();

    setCoins(jsonData);
  };

  return (
    <div className="relative overflow-x-auto">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              ID
            </th>
            <th scope="col" className="px-6 py-3">
              Coin
            </th>
            <th scope="col" className="px-6 py-3">
              Price
            </th>
            <th scope="col" className="px-6 py-3">
              Market Cap
            </th>
            <th>
                Change in 24H
            </th>
          </tr>
        </thead>
        <tbody>
          {coins?.map((coin) => <CryptoRow coin={coin} />)}
        </tbody>
      </table>
    </div>
  );
};
