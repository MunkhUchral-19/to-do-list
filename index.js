const input = document.getElementById("input");
const addBtn = document.getElementById("addbtn");
const history = document.querySelector(".history");

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addBtn.click();
    }
});

addBtn.addEventListener("click", function () {
    if (input.value === "") return;

    const newDiv = document.createElement("div");

    const newP = document.createElement("p");
    newP.textContent = input.value;
    newDiv.appendChild(newP);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
        if (editBtn.textContent === "Edit") {
            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = newP.textContent;

            newDiv.replaceChild(editInput, newP);
            editBtn.textContent = "Save";
        } else {
            const editInput = newDiv.querySelector("input");
            newP.textContent = editInput.value;

            newDiv.replaceChild(newP, editInput);
            editBtn.textContent = "Edit";
        }
    });

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";

    doneBtn.addEventListener("click", function () {
        if (doneBtn.textContent === "Done") {
            newP.classList.add("done");
            doneBtn.textContent = "Undo";
            editBtn.style.display = "none";
        } else {
            newP.classList.remove("done");
            doneBtn.textContent = "Done";
            editBtn.style.display = "inline-block";
        }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        newDiv.remove();
    });

    newDiv.appendChild(editBtn);
    newDiv.appendChild(doneBtn);
    newDiv.appendChild(deleteBtn);

    history.appendChild(newDiv);

    input.value = "";
});