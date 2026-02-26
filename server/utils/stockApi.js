const axios = require('axios');

// simple wrapper around a market data provider like Alpha Vantage or Finnhub
const API_KEY = process.env.MARKET_API_KEY;
const BASE_URL = 'https://www.alphavantage.co/query';

async function getLiveQuote(symbol) {
  if (!API_KEY) throw new Error('MARKET_API_KEY not set');
  const res = await axios.get(BASE_URL, {
    params: {
      function: 'GLOBAL_QUOTE',
      symbol,
      apikey: API_KEY
    }
  });

  const data = res.data['Global Quote'];
  if (!data) throw new Error('No data returned');

  return {
    symbol: data['01. symbol'],
    price: parseFloat(data['05. price']),
    volume: parseInt(data['06. volume'], 10),
    timestamp: data['07. latest trading day']
  };
}

async function getHistoricalDaily(symbol) {
  if (!API_KEY) throw new Error('MARKET_API_KEY not set');
  const res = await axios.get(BASE_URL, {
    params: {
      function: 'TIME_SERIES_DAILY_ADJUSTED',
      symbol,
      outputsize: 'compact',
      apikey: API_KEY
    }
  });

  const series = res.data['Time Series (Daily)'];
  if (!series) throw new Error('No historical data returned');

  // convert to array of { date, open, high, low, close, volume }
  return Object.entries(series).map(([date, vals]) => ({
    date,
    open: parseFloat(vals['1. open']),
    high: parseFloat(vals['2. high']),
    low: parseFloat(vals['3. low']),
    close: parseFloat(vals['4. close']),
    volume: parseInt(vals['6. volume'], 10)
  }));
}

module.exports = { getLiveQuote, getHistoricalDaily };
