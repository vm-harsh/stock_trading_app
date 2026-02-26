const axios = require('axios');
const cron = require('node-cron');
const Stock = require('../models/stockModel');

const API_KEY = process.env.MARKET_API_KEY;
const BASE_URL = 'https://www.alphavantage.co/query';

async function fetchRealtime(symbol) {
  if (!API_KEY) throw new Error('MARKET_API_KEY not set');
  const res = await axios.get(BASE_URL, {
    params: {
      function: 'GLOBAL_QUOTE',
      symbol,
      apikey: API_KEY
    }
  });
  const data = res.data['Global Quote'];
  if (!data) return null;
  return {
    symbol: data['01. symbol'],
    price: parseFloat(data['05. price']),
    volume: parseInt(data['06. volume'], 10),
    dayHigh: parseFloat(data['03. high']),
    dayLow: parseFloat(data['04. low']),
    timestamp: data['07. latest trading day']
  };
}

async function fetchHistorical(symbol) {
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
  if (!series) return [];
  return Object.entries(series).map(([date, vals]) => ({
    date,
    open: parseFloat(vals['1. open']),
    high: parseFloat(vals['2. high']),
    low: parseFloat(vals['3. low']),
    close: parseFloat(vals['4. close']),
    volume: parseInt(vals['6. volume'], 10)
  }));
}

// scheduled update of all stocks every 5 minutes
function scheduleUpdates() {
  cron.schedule('*/5 * * * *', async () => {
    try {
      const stocks = await Stock.find();
      for (const s of stocks) {
        const quote = await fetchRealtime(s.symbol);
        if (quote) {
          s.currentPrice = quote.price;
          s.volume = quote.volume;
          s.dayHigh = quote.dayHigh;
          s.dayLow = quote.dayLow;
          s.addPricePoint({
            date: new Date(quote.timestamp),
            open: quote.price,
            high: quote.dayHigh,
            low: quote.dayLow,
            close: quote.price,
            volume: quote.volume
          });
          await s.save();
        }
      }
      console.log('stocks updated');
    } catch (err) {
      console.error('update error', err.message);
    }
  });
}

module.exports = { fetchRealtime, fetchHistorical, scheduleUpdates };
