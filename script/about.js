const direktorContentTxtAll = document.querySelector('.direktor-content_txt__all');
const direktorContentTxt = document.querySelector('.direktor-content_txt');

direktorContentTxtAll.addEventListener("click", () => {
    direktorContentTxt.classList.add('content-all');
})