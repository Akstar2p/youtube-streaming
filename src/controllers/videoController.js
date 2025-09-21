const Video = require("../models/Video");
const { Op, literal } = require("sequelize");

async function getVideos(req, res) {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    if (isNaN(page) || isNaN(limit) || page < 1 || limit < 1) {
      return res.status(400).json({ error: "Invalid pagination params" });
    }

    const { rows: videos, count } = await Video.findAndCountAll({
      order: [["publishedAt", "DESC"]],
      limit,
      offset: (page - 1) * limit,
    });

    res.json({
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit),
      data: videos,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function searchVideos(req, res) {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: "Query required" });

    // Use MySQL FULLTEXT search with Sequelize literal
    const videos = await Video.findAll({
      where: literal(
        `MATCH (title, description) AGAINST (${Video.sequelize.escape(
          query
        )} IN NATURAL LANGUAGE MODE)`
      ),
      order: [["publishedAt", "DESC"]],
    });

    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getVideos, searchVideos };
