function handleclick() {
let input = document.getElementById("Input");
let name = input.value.trim();
let list = document.getElementById("List");
let li = document.createElement("li");

    li.innerHTML = `
    <span>${name}</span>
    <button class="delete-btn" onclick="deletename(this)">
    Delete
    </button>
    `;

    list.appendChild(li);
    input.value = "";
}

function deletename(button) {
    button.parentElement.remove();
}