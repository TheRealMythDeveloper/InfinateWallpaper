const canvas = document.getElementById("wallpaper");
const ctx = canvas.getContext("2d");

const patternSelect = document.getElementById("patternSelect");
const colorOne = document.getElementById("colorOne");
const colorTwo = document.getElementById("colorTwo");
const scale = document.getElementById("scale");
const distortion = document.getElementById("distortion");
const canvasColor = document.getElementById("canvasColor");
const generateButton = document.getElementById("genButton");
const downloadButton = document.getElementById("download");

canvas.width = 1920;
canvas.height = 1080;
function generateWallpaper() {
    drawPattern(ctx, canvas.width, canvas.height, {
        pattern: patternSelect.value,
        colorOne: colorOne.value,
        colorTwo: colorTwo.value,
        scale: Number(scale.value),
    distortion: Number(distortion.value),
    canvasColor: canvasColor.value,
    });
}



generateButton.addEventListener("click", generateWallpaper);

patternSelect.addEventListener("change", generateWallpaper);

colorOne.addEventListener("input", generateWallpaper);
colorTwo.addEventListener("input", generateWallpaper);
scale.addEventListener("input", generateWallpaper);
distortion.addEventListener("input", generateWallpaper);
downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "infininate-wallpaper.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

generateWallpaper();
 

const randomButton = document.getElementById("randomButton");

randomButton.addEventListener("click", () => {
    const patterns = ["waves", "grid", "circles", "spiral", "marbling", "mandelbrot"];

    patternSelect.value = patterns[Math.floor(Math.random() * patterns.length)];
    colorOne.value = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    colorTwo.value = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    canvasColor.value = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");

    scale.value = Math.floor(Math.random() * 90) + 10;
    distortion.value = Math.floor(Math.random() * 100);

    generateWallpaper();
});