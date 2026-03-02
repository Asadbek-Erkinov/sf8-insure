var elBody = document.querySelector(".body")
var elBtn = elBody.querySelector(".hamburg-btn")



elBtn.addEventListener("click", function() {

    elBody.classList.toggle("show-menu");
    elBody.classList.toggle("omg")

})