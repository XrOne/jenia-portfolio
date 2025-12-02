const fs = require('fs');
const path = require('path');

const log = (msg) => fs.appendFileSync('crop_debug.log', msg + '\n');

try {
    const imgPath = 'k:\\jenia-portfolio\\public\\favicon-hat.png';
    log('Reading from: ' + imgPath);

    if (!fs.existsSync(imgPath)) {
        log('File does not exist!');
        process.exit(1);
    }

    const b64 = fs.readFileSync(imgPath, 'base64');
    log('Read ' + b64.length + ' bytes');
    const dataUrl = `data:image/png;base64,${b64}`;

    const html = `
<!DOCTYPE html>
<html>
<body>
    <img id="source" src="${dataUrl}" onload="crop()" style="display:none;">
    <div id="result"></div>
    <script>
        function crop() {
            const img = document.getElementById('source');
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            
            let minX = canvas.width, minY = canvas.height, maxX = 0, maxY = 0;
            let found = false;

            for (let y = 0; y < canvas.height; y++) {
                for (let x = 0; x < canvas.width; x++) {
                    const alpha = data[(y * canvas.width + x) * 4 + 3];
                    if (alpha > 10) { // Threshold for transparency
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                        found = true;
                    }
                }
            }

            if (!found) {
                document.getElementById('result').innerText = "ERROR: Empty image";
                return;
            }

            // Add a small padding
            const padding = 2;
            minX = Math.max(0, minX - padding);
            minY = Math.max(0, minY - padding);
            maxX = Math.min(canvas.width, maxX + padding);
            maxY = Math.min(canvas.height, maxY + padding);

            const width = maxX - minX;
            const height = maxY - minY;

            const cropCanvas = document.createElement('canvas');
            cropCanvas.width = width;
            cropCanvas.height = height;
            const cropCtx = cropCanvas.getContext('2d');
            cropCtx.drawImage(canvas, minX, minY, width, height, 0, 0, width, height);

            document.getElementById('result').innerText = cropCanvas.toDataURL('image/png');
        }
    </script>
</body>
</html>
    `;

    fs.writeFileSync('public/crop.html', html);
    console.log('Created public/crop.html');
} catch (e) {
    console.error(e);
}
