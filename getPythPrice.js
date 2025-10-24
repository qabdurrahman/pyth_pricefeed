const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

async function getPythPrice(priceId) {
    const url = `https://hermes.pyth.network/api/latest_price_feeds?ids[]=${priceId}`;
    const response = await fetch(url);
    const data = await response.json();
    // The price is in data[0].price.price
    return data[0].price.price;
}

const priceId = '0xff61491a931112ddf1bd8147cd1b641375f79f5825126d665480874634fd0ace';
getPythPrice(priceId).then(price => {
    console.log('Current price:', price);
});
