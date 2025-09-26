const axios = require('axios');

const API_URL = "https://production.dataviz.cnn.io/index/fearandgreed/graphdata";

async function fetchFearAndGreedData() {
    try {
        const response = await axios.get(API_URL, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36",
                "Accept": "application/json",
                "Referer": "https://edition.cnn.com",
            }
        });

        const data = response.data;

        const extractedData = {
            fear_and_greed: data.fear_and_greed,
            fear_and_greed_historical: data.fear_and_greed_historical
        };

        console.log(extractedData);
    } catch (error) {
        console.error("Error fetching data:", error.response ? error.response.status : error.message);
    }
}

fetchFearAndGreedData();
