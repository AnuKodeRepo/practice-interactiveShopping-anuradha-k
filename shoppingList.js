// Cache DOM elements once for efficient reuse
const itemInput = document.getElementById("item-input");
const addBtn = document.querySelector("#add-btn");
const shoppingList = document.querySelector("#shopping-list");

function createListItem(text) {
  const li = document.createElement("li");
  li.className = "shopping-item";

  const textSpan = document.createElement("span");
  textSpan.className = "item-text";
  textSpan.textContent = text;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "Remove";

  actionsDiv.append(editBtn, removeBtn);
  li.append(textSpan, actionsDiv);

  return li;
}

function handleAddItem() {
  const value = itemInput.value.trim();
  if (!value) {
    itemInput.focus();
    return;
  }

  const listItem = createListItem(value);
  shoppingList.appendChild(listItem);

  itemInput.value = "";
  itemInput.focus();
}

function enterEditMode(li) {
  const textSpan = li.querySelector(".item-text");
  const editBtn = li.querySelector(".edit-btn");
  if (!textSpan || !editBtn) return;

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = textSpan.textContent;
  editInput.setAttribute("aria-label", "Edit item text");

  li.replaceChild(editInput, textSpan);

  editBtn.textContent = "Save";
  editBtn.classList.remove("edit-btn");
  editBtn.classList.add("save-btn");

  editInput.focus();
  editInput.select();
}

function saveEditMode(li) {
  const editInput = li.querySelector(".edit-input");
  const saveBtn = li.querySelector(".save-btn");
  if (!editInput || !saveBtn) return;

  const updatedText = editInput.value.trim();
  if (!updatedText) {
    editInput.focus();
    return;
  }

  const textSpan = document.createElement("span");
  textSpan.className = "item-text";
  textSpan.textContent = updatedText;

  li.replaceChild(textSpan, editInput);

  saveBtn.textContent = "Edit";
  saveBtn.classList.remove("save-btn");
  saveBtn.classList.add("edit-btn");
}

// Add item on button click or Enter key
addBtn.addEventListener("click", handleAddItem);
itemInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleAddItem();
  }
});

// Event delegation for Edit, Save, and Remove buttons
shoppingList.addEventListener("click", (event) => {
  const target = event.target;
  const li = target.closest(".shopping-item");
  if (!li) return;

  if (target.classList.contains("remove-btn")) {
    li.remove();
  } else if (target.classList.contains("edit-btn")) {
    enterEditMode(li);
  } else if (target.classList.contains("save-btn")) {
    saveEditMode(li);
  }
});

// Optional: press Enter inside the edit field to save
shoppingList.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target.classList.contains("edit-input")) {
    const li = event.target.closest(".shopping-item");
    if (li) {
      saveEditMode(li);
    }
  }
});