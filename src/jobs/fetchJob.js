const cron = require("node-cron");
const { fetchVideos } = require("../services/youtubeService");

let task;

// Start the cron job
function startFetchJob() {
  if (task) {
    console.log("⚠️ Fetch job already running.");
    return;
  }

  task = cron.schedule("*/10 * * * * *", async () => {
    console.log("⏳ Fetching latest videos...");
    const result = await fetchVideos("official");

    if (result?.stop) {
      stopFetchJob();
    }
  });

  console.log("✅ Fetch job started.");
}
// Optional: stop the cron job manually
function stopFetchJob() {
  if (task) {
    task.stop();
    task = null;
    console.log("🛑 Fetch job stopped.");
  }
}

module.exports = { startFetchJob, stopFetchJob };
