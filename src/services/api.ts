// src/services/api.ts

import type { Holding, CapitalGains } from "../types";

export const fetchHoldings = (): Promise<Holding[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          coin: "USDC",
          coinName: "USDC",
          logo: "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png",
          currentPrice: 85.41,
          totalHolding: 0.0015339999999994802,
          averageBuyPrice: 1.5863185433764244,
          stcg: { balance: 0.0015339999999994802, gain: 0.12858552735441697 },
          ltcg: { balance: 0, gain: 0 },
        },
        {
          coin: "WETH",
          coinName: "Polygon WETH",
          logo: "https://coin-images.coingecko.com/coins/images/2518/large/weth.png",
          currentPrice: 211756,
          totalHolding: 0.00023999998390319965,
          averageBuyPrice: 3599.856066001555,
          stcg: { balance: 0.00023999998390319965, gain: 49.957471193511736 },
          ltcg: { balance: 0, gain: 0 },
        },
        {
          coin: "SOL",
          coinName: "Solana",
          logo: "https://coin-images.coingecko.com/coins/images/22876/large/SOL_wh_small.png",
          currentPrice: 14758.01,
          totalHolding: 0.5,
          averageBuyPrice: 12000,
          stcg: { balance: 0.5, gain: 2000 },
          ltcg: { balance: 0, gain: 0 },
        },
        {
          coin: "ETH",
          coinName: "Ethereum",
          logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png",
          currentPrice: 216182,
          totalHolding: 0.00042,
          averageBuyPrice: 3909.79,
          stcg: { balance: 0.00042, gain: 89.4 },
          ltcg: { balance: 0, gain: -100 }, // negative example
        },
        {
          coin: "MATIC",
          coinName: "Polygon",
          logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png",
          currentPrice: 22.22,
          totalHolding: 2.75,
          averageBuyPrice: 0.68,
          stcg: { balance: 2.75, gain: 59.24 },
          ltcg: { balance: 0, gain: 0 },
        },
        {
          coin: "LINK",
          coinName: "Chainlink",
          logo: "https://coin-images.coingecko.com/coins/images/877/large/chainlink-new-logo.png",
          currentPrice: 1450.14,
          totalHolding: 0.000047,
          averageBuyPrice: 9.17,
          stcg: { balance: 0.000047, gain: 0.06 },
          ltcg: { balance: 0, gain: 0 },
        },
      ]);
    }, 500);
  });

export const fetchCapitalGains = (): Promise<{ capitalGains: CapitalGains }> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        capitalGains: {
          stcg: {
            profits: 70200.88,
            losses: 1548.53,
          },
          ltcg: {
            profits: 5020,
            losses: 3050,
          },
        },
      });
    }, 500);
  });