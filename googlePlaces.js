const axios = require('axios');
const readline = require('readline');

// Replace this with your real Google API key
const API_KEY = 'AIzaSyBXcbDT-jlb7dBWvRom-aYZYcd0llVdujQ';

// Create readline interface for terminal input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Main function
const searchBusiness = async (query) => {
  try {
    // Step 1: Text Search
    const searchUrl = 'https://maps.googleapis.com/maps/api/place/textsearch/json';
    const searchRes = await axios.get(searchUrl, {
      params: {
        query,
        region: 'ca',
        key: API_KEY
      }
    });

    if (!searchRes.data.results.length) {
      console.log('No businesses found.');
      return;
    }

    const place = searchRes.data.results[0];
    console.log('\nFound:', place.name);
    console.log('Place ID:', place.place_id);

    // Step 2: Get Place Details
    const detailsUrl = 'https://maps.googleapis.com/maps/api/place/details/json';
    const detailsRes = await axios.get(detailsUrl, {
      params: {
        place_id: place.place_id,
        fields: 'name,rating,reviews,formatted_address,formatted_phone_number,url',
        key: API_KEY
      }
    });

    const details = detailsRes.data.result;

    console.log('\nBusiness Info:');
    console.log('Name:', details.name);
    console.log('Address:', details.formatted_address);
    console.log('Phone:', details.formatted_phone_number || 'N/A');
    console.log('Rating:', details.rating);
    console.log('Google Maps:', details.url);

    if (details.reviews) {
      console.log('\nTop Reviews:');
      details.reviews.slice(0, 3).forEach((review, i) => {
        console.log(`\n${i + 1}. ${review.author_name} (${review.rating}/5):`);
        console.log(review.text);
      });
    } else {
      console.log('\nNo reviews available.');
    }

  } catch (err) {
    console.error('Error:', err.message);
  }
};

// Ask user for input
rl.question('Enter a business name to search: ', (answer) => {
  if (!answer.trim()) {
    console.log('Please enter a valid name.');
    rl.close();
    return;
  }
  searchBusiness(answer.trim()).finally(() => rl.close());
});

