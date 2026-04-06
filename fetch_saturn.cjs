const https = require('https');
const fs = require('fs');

function downloadFromWikimedia(filename, dest) {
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
        console.log(`Downloading: ${imgUrl}`);
        https.get(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (imgRes) => {
          imgRes.pipe(fs.createWriteStream(dest));
          imgRes.on('end', () => console.log(`Done: ${dest}`));
        });
      } catch (e) { console.error(e); }
    });
  });
}

downloadFromWikimedia("File:Solarsystemscope_texture_2k_saturn.jpg", "public/textures/saturn_color.jpg");
downloadFromWikimedia("File:Solarsystemscope_texture_2k_saturn_ring_alpha.png", "public/textures/saturn_ring.png");
