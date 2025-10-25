import React from "react";
import { Link, useNavigate } from "react-router-dom";

export const CryptoRow = (prop) => {

  const navigate = useNavigate();
  
  const renderChangePrice = () => {
    const classChange =
      prop.coin.price_change_24h > 0 ? "text-green-400" : "text-red-400";

    return (
      <td className={`px-6 py-4 ${classChange}`}>
        {prop.coin.price_change_24h.toFixed(2)}
      </td>
    );
  };

  const handleNavigate = () => {
    navigate('/detail/' + prop.coin.id)
  }

  return (
    <tr className="bg-white border-b">
      <th className="px-6 py-4 font-medium text-blue-600 whitespace-nowrap">
        {prop.coin.id}
      </th>
      <td className="px-6 py-4 flex gap-4 items-center" onClick={handleNavigate}>
        <img src={prop.coin.image} width={40} />
        {/* <Link to='/detail'>{prop.coin.symbol}</Link> */}
        <span>{prop.coin.symbol}</span>
      </td>
      <td className="px-6 py-4">${prop.coin.current_price}</td>
      <td className="px-6 py-4">{prop.coin.market_cap}</td>
      {renderChangePrice()}
    </tr>
  );
};

// Link Component from the React Router Dom , it is similar to anchor tag <a href ="path" />

// useNavigate