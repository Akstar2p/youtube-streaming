let keys = process.env.YT_API_KEYS.split(",").map(k => k.trim());
let index = 0;

function getKey() {
  return keys[index];
}

function rotateKey() {
  index = (index + 1) % keys.length;
  console.warn(`🔄 Rotated API key, now using index ${index}`);
  return getKey();
}

function hasMultipleKeys() {
  return keys.length > 1;
}

module.exports = { getKey, rotateKey, hasMultipleKeys };
