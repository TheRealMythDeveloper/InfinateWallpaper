const canvas = document.getElementById("wallpaper");
const ctx = canvas.getContext("2d");

const patternSelect = document.getElementById("patternSelect");
const colorOne = document.getElementById("colorOne");
const colorTwo = document.getElementById("colorTwo");
const scale = document.getElementById("scale");
const distortion = document.getElementById("distortion");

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
    distortion: Number(distortion.value)
    });
}


console.log("Generate:", generateButton);
console.log("Download:", downloadButton);
console.log("Pattern:", patternSelect);
console.log("Color 1:", colorOne);
console.log("Color 2:", colorTwo);
console.log("Scale:", scale);
console.log("Distortion:", distortion);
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
 