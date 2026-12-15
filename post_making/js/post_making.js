const selectFile = document.getElementById("selectbtn");
const fileinput = document.getElementById("fileinput");
const preview = document.getElementById("preview");
const uploadbtn = document.getElementById("uploadbtn");
const uploadplace = document.querySelector(".uploadplace");
 selectFile.addEventListener("click", () => {
    fileinput.click();
 });
 fileinput.addEventListener("change", () => {
    const file = fileinput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
        alert("Please upload image or video");
        return;
    }
    const url = URL.createObjectURL(file);

    preview.classList.add("active");

    preview.innerHTML = "";

    let media;

    if (file.type.startsWith("image/")) {
        media = document.createElement("img");
    } else {
        media = document.createElement("video");
        media.controls = true;
        media.autoplay = true;
        media.muted = true;
        media.loop = true;
    }

    media.src = url;
    media.classList.add("preview-media");
    uploadplace.classList.add("uploaded");

    preview.appendChild(media);
    uploadbtn.hidden = false;
 });