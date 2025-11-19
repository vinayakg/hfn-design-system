export const extractDominantColor = (imageUrl: string): Promise<string> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = imageUrl;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve('rgba(255, 255, 255, 0.65)');
          return;
        }

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        let r = 0;
        let g = 0;
        let b = 0;
        let count = 0;

        for (let i = 0; i < data.length; i += 40) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }

        r = Math.floor(r / count);
        g = Math.floor(g / count);
        b = Math.floor(b / count);

        const lighterR = Math.min(255, r + 80);
        const lighterG = Math.min(255, g + 80);
        const lighterB = Math.min(255, b + 80);

        const overlayColor = `rgba(${lighterR}, ${lighterG}, ${lighterB}, 0.78)`;
        resolve(overlayColor);
      } catch {
        resolve('rgba(255, 255, 255, 0.65)');
      }
    };

    img.onerror = () => {
      resolve('rgba(255, 255, 255, 0.65)');
    };
  });
};
