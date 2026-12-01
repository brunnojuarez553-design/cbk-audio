const sharp = require('sharp');
const { join } = require('node:path');
module.exports = async function favicon(req, res) {
  const source = join(process.cwd(), 'assets/brand/cbk-shield-192.webp');
  const image = await sharp(source).ensureAlpha().resize(96,96,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).png().toBuffer();
  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send(image);
};
