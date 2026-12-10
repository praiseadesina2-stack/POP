const { Jimp } = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('public/logo-gen.png');
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b);
      
      if (luminance < 15) {
        this.bitmap.data[idx + 3] = 0;
      } else if (luminance < 100) {
        let alpha = Math.floor(((luminance - 15) / 85) * 255);
        this.bitmap.data[idx + 3] = alpha;
        this.bitmap.data[idx + 0] = Math.min(255, r * 1.5);
        this.bitmap.data[idx + 1] = Math.min(255, g * 1.5);
        this.bitmap.data[idx + 2] = Math.min(255, b * 1.5);
      }
    });
    await image.write('public/logo-gen.png');
    console.log('Background removed successfully.');
  } catch (err) {
    console.error(err);
  }
}
processImage();
