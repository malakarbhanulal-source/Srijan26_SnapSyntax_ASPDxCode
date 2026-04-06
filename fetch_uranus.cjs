const https = require('https');
const fs = require('fs');

// Use Wikimedia Commons API to get the real URL
const filename = "File:Solarsystemscope_texture_2k_uranus.jpg";
const apiUrl = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(filename)}&prop=imageinfo&iiprop=url&format=json`;

https.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const pages = json.query.pages;
      const pageId = Object.keys(pages)[0];
      const imgUrl = pages[pageId].imageinfo[0].url;
      console.log("Found URL:", imgUrl);
      https.get(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (imgRes) => {
        imgRes.pipe(fs.createWriteStream('public/textures/uranus_color.jpg'));
        imgRes.on('end', () => console.log("Done!"));
      });
    } catch (e) {
      console.error(e);
    }
  });
});
