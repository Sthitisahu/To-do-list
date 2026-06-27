const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = `<i class="fa-regular fa-circle"></i>${inputBox.value}`;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
});

listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    } else {
        let li = e.target.closest("li");
        if (li) {
            li.classList.toggle("checked");
            let icon = li.querySelector("i");
            if (icon) {
                if (li.classList.contains("checked")) {
                    icon.className = "fa-solid fa-circle-check";
                } else {
                    icon.className = "fa-regular fa-circle";
                }
            }
        }
    }
});
