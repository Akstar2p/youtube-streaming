const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Video = sequelize.define(
  "Video",
  {
    videoId: { type: DataTypes.STRING, unique: true, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    publishedAt: { type: DataTypes.DATE, allowNull: false, index: true },
    thumbnailUrl: { type: DataTypes.STRING },
  },
  {
    indexes: [
      { fields: ["publishedAt"] },
      { fields: ["title"] },
      { type: "FULLTEXT", fields: ["title", "description"] },
    ],
  }
);

module.exports = Video;
