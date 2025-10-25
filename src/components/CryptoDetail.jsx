import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

// How would this component know that which coin are we showing right now ?

const API_URL = "https://api.coingecko.com/api/v3/coins/";

export const CryptoDetail = () => {
  const param = useParams();
  const coin = param.id;

  const [coinInfo, setCoinInfo] = useState(null);

  const getCryptoById = async () => {
    const data = await fetch(API_URL + coin + "?vs_currency=cad");
    const jsonData = await data.json();
    setCoinInfo(jsonData);
  };

  useEffect(() => {
    getCryptoById();
  }, []);

  if (coinInfo === null) {
    return <div>Loading...</div>;
  }

  const renderCryptoCard = () => {
    return (
      <div className=" p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <img width={200} src={coinInfo.image?.large} alt="" />
        <a href="#">
          <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            {coinInfo.name}
          </h5>
        </a>
        <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
          {coinInfo.description?.en}
        </p>
      </div>
    );
  };

  const renderCryptoMetadata = () => {
    return (
      <div className=" p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
        <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
          <h1>Categories</h1>
          {coinInfo?.categories?.map((category) => {
            return (
              <span class="bg-red-100 text-red-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-red-900 dark:text-red-300">
                {category}
              </span>
            );
          })}
        </p>

        <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
          <h1>All Time High</h1>
          <span class="bg-red-100 text-red-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-yellow-400 dark:text-black-300">
            ${coinInfo.market_data.ath.cad}
          </span>
        </p>

        <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
          <h1>Market Cap</h1>
          <span class="bg-red-100 text-red-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-yellow-400 dark:text-black-300">
            Volume - {coinInfo.market_data.market_cap.cad}
          </span>
        </p>
      </div>
    );
  };

  return (
    <div className="flex  flex-col gap-8">
      <button className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
        <Link to="/">Go Back </Link>
      </button>
      {renderCryptoCard()}
      {renderCryptoMetadata()}
    </div>
  );
};
