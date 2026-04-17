export const fetchCapitalGains = () =>
  new Promise((resolve) =>
    setTimeout(() =>
      resolve({
        capitalGains: {
          stcg: { profits: 70200.88, losses: 1548.53 },
          ltcg: { profits: 5020, losses: 3050 },
        },
      }), 600)
  );

export const fetchHoldings = () =>
  new Promise((resolve) =>
    setTimeout(() =>
      resolve([
        { coin: "BTC", coinName: "Bitcoin", logo: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400", currentPrice: 8541000, totalHolding: 0.0021, averageBuyPrice: 3200000, stcg: { balance: 0.0012, gain: 12000 }, ltcg: { balance: 0.0009, gain: 8500 } },
        { coin: "ETH", coinName: "Ethereum", logo: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628", currentPrice: 216182, totalHolding: 0.0004211938732637162, averageBuyPrice: 3909.792264648455, stcg: { balance: 0.0004211938732637162, gain: 89.40775336229291 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "USDC", coinName: "USD Coin", logo: "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png?1696506694", currentPrice: 85.41, totalHolding: 0.0015339999999994802, averageBuyPrice: 1.5863185433764244, stcg: { balance: 0.0015339999999994802, gain: 0.12858552735441697 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "WETH", coinName: "Wrapped Ether", logo: "https://coin-images.coingecko.com/coins/images/2518/large/weth.png?1696503332", currentPrice: 211756, totalHolding: 0.00023999998390319965, averageBuyPrice: 3599.856066001555, stcg: { balance: 0.00023999998390319965, gain: 49.957471193511736 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "SOL", coinName: "Solana", logo: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png?1718769756", currentPrice: 14758.01, totalHolding: 0.12, averageBuyPrice: 8000, stcg: { balance: 0.07, gain: 820.5 }, ltcg: { balance: 0.05, gain: 380.0 } },
        { coin: "WPOL", coinName: "Wrapped POL", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 22.08, totalHolding: 2.3172764293128694, averageBuyPrice: 0.5227311370876341, stcg: { balance: 1.3172764293128694, gain: 49.954151016387065 }, ltcg: { balance: 1, gain: 20 } },
        { coin: "MATIC", coinName: "Polygon", logo: "https://coin-images.coingecko.com/coins/images/4713/large/polygon.png?1698233745", currentPrice: 22.22, totalHolding: 2.75145540184285, averageBuyPrice: 0.6880274617804887, stcg: { balance: 2.75145540184285, gain: 59.244262152615974 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "GONE", coinName: "Gone", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 0.0001462, totalHolding: 696324.3075326696, averageBuyPrice: 0.00001637624055112482, stcg: { balance: 696324.3075326696, gain: 90.39943939952589 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "USDT", coinName: "Tether USD", logo: "https://coin-images.coingecko.com/coins/images/325/large/Tether.png?1696501661", currentPrice: 85.42, totalHolding: 0.0001580000000558357, averageBuyPrice: 1.4988059369185402, stcg: { balance: 0.0001580000000558357, gain: 0.01325954866665267 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "LINK", coinName: "Chainlink", logo: "https://coin-images.coingecko.com/coins/images/877/large/chainlink-new-logo.png?1696502009", currentPrice: 1450.14, totalHolding: 0.000047233224826389, averageBuyPrice: 9.172984515948809, stcg: { balance: 0.000047233224826389, gain: 0.06806151900976895 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "EZ", coinName: "EasyFi V2", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 0.885074, totalHolding: 0.0005424384664524931, averageBuyPrice: 6.539367177529248, stcg: { balance: 0.0005424384664524931, gain: -0.0030671061200917595 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "FRM", coinName: "Ferrum Network", logo: "https://coin-images.coingecko.com/coins/images/8251/large/FRM.png?1696508455", currentPrice: 0.093794, totalHolding: 6.442993445432421e-7, averageBuyPrice: 0.453964789704584, stcg: { balance: 6.442993445432421e-7, gain: -2.3205780373028534e-7 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "FTM", coinName: "Fantom", logo: "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg", currentPrice: 52.99, totalHolding: 0.04265758808550148, averageBuyPrice: 1.7040326829291739, stcg: { balance: 0.04265758808550148, gain: 2.1877356683780986 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "WELT", coinName: "Fabwelt", logo: "https://coin-images.coingecko.com/coins/images/20505/large/welt.PNG?1696519911", currentPrice: 0.060863, totalHolding: 1.063542780948968, averageBuyPrice: 0.01520546569793174, stcg: { balance: 1.063542780948968, gain: 0.048558741002894576 }, ltcg: { balance: 0, gain: 0 } },
        { coin: "OX", coinName: "OX Coin", logo: "https://coin-images.coingecko.com/coins/images/35365/large/logo.png?1708395976", currentPrice: 0.13319, totalHolding: 5, averageBuyPrice: 0.018408606024462898, stcg: { balance: 5, gain: 0.5739069698776855 }, ltcg: { balance: 0, gain: 0 } },
      ]), 800)
  );
