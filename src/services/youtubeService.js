const axios = require("axios");
const Video = require("../models/Video");
const { getKey, rotateKey } = require("../utils/apiKeyManager");

async function fetchVideos(query = "football") {
  const keysArray = process.env.YT_API_KEYS.split(",");
  let keysTried = 0;

  while (keysTried < keysArray.length) {
    try {
      const url = `https://www.googleapis.com/youtube/v3/search?key=${getKey()}&part=snippet&type=video&order=date&q=${query}&maxResults=10`;
      const { data } = await axios.get(url);

      for (let item of data.items) {
        await Video.findOrCreate({
          where: { videoId: item.id.videoId },
          defaults: {
            title: item.snippet.title,
            description: item.snippet.description,
            publishedAt: item.snippet.publishedAt,
            thumbnailUrl: item.snippet.thumbnails?.default?.url,
          },
        });
      }

      console.log("✅ Videos fetched and stored.");
      return { success: true }; // success
    } catch (err) {
      const errMsg = err.response?.data?.error?.message || err.message;
      console.error("Error fetching videos:", errMsg);

      if (errMsg.includes("quota")) {
        console.warn("API key quota exhausted. Rotating key...");
        rotateKey();
        keysTried++;
      } else {
        return { success: false, stop: true }; // stop on non-quota errors
      }
    }
  }

  // All keys exhausted
  console.error("❌ All API keys exhausted.");
  return { success: false, stop: true }; // tell job controller to stop
}

module.exports = { fetchVideos };
