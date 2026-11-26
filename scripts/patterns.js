function drawPattern(ctx, width, height, settings) {
const { pattern, colorOne, colorTwo, scale, distortion, canvasColor } = settings;
ctx.clearRect(0,0,width,height);
ctx.fillStyle = canvasColor;
ctx.fillRect(0, 0, width, height);
const size = scale * 2;
const warp = distortion/10;
 
if (pattern === "waves") {
    for (let y =0; y< height; y += size) {
        ctx.beginPath();
        for (let x = 0; x <= width; x+= 4) {
            const offset = Math.sin(x/35 + y/20)* warp * 12;
            
            const wave = Math.sin(x / 40 + y/ 30) * size * 0.5;

            if (x === 0) {
                ctx.moveTo(x, y + wave + offset);

            } else {
                ctx.lineTo(x,y + wave + offset);
            }
        }
        ctx.strokeStyle = colorOne;
        ctx.lineWidth = Math.max(1, scale/8);
        ctx.stroke();
    }
}
else if (pattern === "grid") { 
    for (let x = 0; x< width; x += size) {
        for (let y = 0; y < height; y += size) {
            const offset = Math.sin(x/30 + y/30) * warp * 4;
            ctx.strokeStyle = colorOne;
            ctx.lineWidth = 2; 
            ctx.strokeRect(
                x+offset, 
                y + offset,
                size * 0.8,
                size * 0.8
            );
        }

    }
}
else if (pattern === "circles") {
    for (let x = 0; x < width; x += size) {
        for (let y = 0; y < height; y += size) {
            const radius = size * 0.3;
            const offset = Math.sin(x/20 + y/20) * warp * 5;

            ctx.beginPath();
            ctx.arc(x+offset, y+ offset, radius, 0, Math.PI * 2);
            ctx.strokeStyle = colorTwo;
            ctx.lineWidth = 3;
            ctx.stroke();
        }
    }
}
 else if (pattern === "spiral") {
        const centerX = width / 2;
        const centerY = height / 2;

        for (let i = 0; i < 12; i++) {
            ctx.beginPath();

            for (let angle = 0; angle < Math.PI * 12; angle += 0.05) {
                const radius = angle * Math.max(width, height) / 45;
                const twist = Math.sin(angle + i) * warp * 2;

                const x = centerX + Math.cos(angle + i * 0.2) * (radius + twist);
                const y = centerY + Math.sin(angle + i * 0.2) * (radius + twist);

                if (angle === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.strokeStyle = i % 2 === 0 ? colorOne : colorTwo;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    else if (pattern === "marbling") {
ctx.fillStyle = canvasColor;
        ctx.fillRect(0,0, width, height);

      
        const spacing = Math.max(0.8, scale * 0.035);
        const strength = 0.8 + distortion * 0.035;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        
        for (let startY = 0; startY < height; startY += spacing) {
    let x = -20;
    let y = startY;
            ctx.beginPath();
            ctx.moveTo(x,y);

            for ( let step = 0; step< width/2; step++) {

                const waveOne = Math.sin(x / 110 + y/90)
                const waveTwo = Math.sin(x / 65 + y/ 130)
                const waveThree = Math.sin(x / 180 + y/ 55)


                let vx = 1.5
let vy = (waveTwo + waveThree) * strength * 0.45;

                const centerX = width * 0.5;
                const centerY = height * 0.5;

                const dx = x - centerX;
                const dy = y - centerY;
const distance =  Math.sqrt(dx*dx + dy * dy) + 1;

                    vx -= (dy / distance) * 0.65;

                    vy += (dx / distance) * 0.65;
                
                const speed = Math.sqrt(vx * vx + vy*vy);
                x += (vx / speed) * 3;
                y += (vy / speed) * 3;

                ctx.lineTo(x,y);

                if (x > width + 30) {
    break;
}

            }

            const band = Math.floor(startY / (spacing * 4));

            ctx.strokeStyle = band % 2 === 0 ? colorOne : colorTwo;
            ctx.globalAlpha = 0.75; 
            ctx.lineWidth = Math.max(1.5, spacing * 1.8);
            ctx.stroke();
        }
    ctx.globalAlpha = 1;
    }
    else if (pattern === "mandelbrot") {
        const zoom = scale / 30;
    }
}  
