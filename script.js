var popupoverlay = document.querySelector(".popup_overlay")
var popupbox = document.querySelector(".popup-box")
var addpopup = document.getElementById("addpopup")

addpopup.addEventListener("click", function() {
    popupoverlay.style.display = "block"
    popupbox.style.display = "block"
})

var cancelbtn = document.getElementById("cancel")

cancelbtn.addEventListener("click", function(event) {
    event.preventDefault()   
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})

var booktitle = document.getElementById("book-title-input")
var bookauthor = document.getElementById("book-author-input")
var bookdecription = document.getElementById("bookdescription")
var addbook = document.getElementById("add-book")
var container = document.querySelector(".container")

addbook.addEventListener("click", function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `<h2>${booktitle.value}</h2>
            <h5>${bookauthor.value}</h5>
            <p>${bookdecription.value}</p>
   <button  onclick="button(event)">Delete</button>`
            container.append(div)
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})
function button(event){
    event.target.parentElement.remove()
}