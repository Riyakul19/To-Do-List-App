function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();
  if (!taskText) return;

  // Create list item
  const li = document.createElement("li");

  // Task text inside span
  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  // Action buttons container
  const actionDiv = document.createElement("div");
  actionDiv.classList.add("action-buttons");

  // ✅ Complete button
  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = "✔"; // tick mark
  completeBtn.classList.add("complete-btn");
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
  };

  // ✏ Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", taskSpan.textContent);
    if (newText !== null && newText.trim() !== "") {
      taskSpan.textContent = newText.trim();
    }
  };

  // 🗑 Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => li.remove();

  // Append buttons to container
  actionDiv.appendChild(completeBtn);
  actionDiv.appendChild(editBtn);
  actionDiv.appendChild(deleteBtn);

  // Append to list item
  li.appendChild(taskSpan);
  li.appendChild(actionDiv);

  // Add to task list
  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}
