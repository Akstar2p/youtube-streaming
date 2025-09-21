const express = require("express");
const { getVideos, searchVideos } = require("../controllers/videoController");

const router = express.Router();

router.get("/videos", getVideos);
router.get("/search", searchVideos);

module.exports = router;
