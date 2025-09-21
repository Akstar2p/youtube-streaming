const cron = require("node-cron");
const { fetchVideos } = require("../services/youtubeService");

function startFetchJob() {
  cron.schedule("*/10 * * * * *", async () => {
    console.log("⏳ Fetching latest videos...");
    await fetchVideos("football"); // choose query
  });
}

module.exports = { startFetchJob };
