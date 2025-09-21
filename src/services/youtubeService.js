const axios = require("axios");
const Video = require("../models/Video");
const { getKey, rotateKey, hasMultipleKeys } = require("../utils/apiKeyManager");

async function fetchVideos(query = "football") {
  try {
    const url = `https://www.googleapis.com/youtube/v3/search?key=${getKey()}&part=snippet&type=video&order=date&q=${query}&maxResults=10`;

    const { data } = await axios.get(url);

    if (!data.items) {
      console.warn("No items fetched from YouTube API");
      return;
    }

    for (let item of data.items) {
      try {
        await Video.findOrCreate({
          where: { videoId: item.id.videoId },
          defaults: {
            title: item.snippet.title,
            description: item.snippet.description,
            publishedAt: item.snippet.publishedAt,
            thumbnailUrl: item.snippet.thumbnails?.high?.url || null,
          },
        });
      } catch (dbErr) {
        console.error("DB insert error:", dbErr.message);
      }
    }

    console.log(`${data.items.length} videos fetched and stored.`);
  } catch (err) {
    console.error("Error fetching videos:", err.response?.data?.error?.message || err.message);

    if (hasMultipleKeys()) {
      rotateKey();
    }
  }
}

module.exports = { fetchVideos };
