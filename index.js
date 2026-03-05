
const taskForm = document.getElementById("task-form");
const confirmCloseDialog = document.getElementById("confirm-close-dialog");
const openTaskFormBtn = document.getElementById("open-task-form-btn");
const closeTaskFormBtn = document.getElementById("close-task-form-btn");
const addOrUpdateTaskBtn = document.getElementById("add-or-update-task-btn");

const cancelBtn = document.getElementById("cancel-btn");
const discardBtn = document.getElementById("discard-btn");

const tasksContainer = document.getElementById("tasks-container");

const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");
const descriptionInput = document.getElementById("description-input");

/* Loading tasks from localStorage */
const taskData = JSON.parse(localStorage.getItem("data")) || [];

/* Holds task being edited */
let currentTask = {};


/* Remove special characters */
const removeSpecialChars = (val) => {
  return val.trim().replace(/[^A-Za-z0-9\-\s]/g, '')
}


/* Add or update */
const addOrUpdateTask = () => {

  /* Prevent empty titles */
  if (!titleInput.value.trim()) {
    alert("Please provide a title");
    return;
  }

  /* Check if task already exists */
  const dataArrIndex = taskData.findIndex(
    (item) => item.id === currentTask.id
  );

  /* Creating task object */
  const taskObj = {
    id:
      `${removeSpecialChars(titleInput.value)
        .toLowerCase()
        .split(" ")
        .join("-")}-${Date.now()}`,

    title: titleInput.value,
    date: dateInput.value,
    description: descriptionInput.value
  };

  /* new task */
  if (dataArrIndex === -1) {
    taskData.unshift(taskObj);
  }
  else {
    /*editing existing task */
    taskData[dataArrIndex] = taskObj;
  }

  localStorage.setItem("data", JSON.stringify(taskData));
  updateTaskContainer();
  reset();
};


/* Render tasks to page */
const updateTaskContainer = () => {

  tasksContainer.innerHTML = "";

  taskData.forEach(({ id, title, date, description }) => {

    tasksContainer.innerHTML += `
      <div class="task" id="${id}">
        <p><strong>Title:</strong> ${title}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Description:</strong> ${description}</p>

        <button onclick="editTask(this)" class="btn">
          Edit
        </button>

        <button onclick="deleteTask(this)" class="btn">
          Delete
        </button>

      </div>
    `;
  });
};


/* Delete task */
const deleteTask = (buttonEl) => {

  const dataArrIndex = taskData.findIndex(
    (item) => item.id === buttonEl.parentElement.id
  );


  buttonEl.parentElement.remove();
  taskData.splice(dataArrIndex, 1);
  /* Update */
  localStorage.setItem("data", JSON.stringify(taskData));
};


/* Edit task */
const editTask = (buttonEl) => {

  const dataArrIndex = taskData.findIndex(
    (item) => item.id === buttonEl.parentElement.id
  );

  /* editing Store task */
  currentTask = taskData[dataArrIndex];

  /* Populate form */
  titleInput.value = currentTask.title;
  dateInput.value = currentTask.date;
  descriptionInput.value = currentTask.description;

  /* button text */
  addOrUpdateTaskBtn.innerText = "Update Task";

  /* Show form */
  taskForm.classList.toggle("hidden");
};


/* Reset form */
const reset = () => {

  addOrUpdateTaskBtn.innerText = "Add Task";

  titleInput.value = "";
  dateInput.value = "";
  descriptionInput.value = "";

  taskForm.classList.toggle("hidden");

  currentTask = {};
};


/* Load tasks */
if (taskData.length) {
  updateTaskContainer();
}


/* Open form */
openTaskFormBtn.addEventListener("click", () => {
  taskForm.classList.toggle("hidden");
});


/* Close form button */
closeTaskFormBtn.addEventListener("click", () => {

  const formInputsContainValues =
    titleInput.value ||
    dateInput.value ||
    descriptionInput.value;

  const formInputValuesUpdated =
    titleInput.value !== currentTask.title ||
    dateInput.value !== currentTask.date ||
    descriptionInput.value !== currentTask.description;

  if (formInputsContainValues && formInputValuesUpdated) {
    confirmCloseDialog.showModal();
  } else {
    reset();
  }
});


/* Cancel dialog */
cancelBtn.addEventListener("click", () =>
  confirmCloseDialog.close()
);


/* Discard changes */
discardBtn.addEventListener("click", () => {

  confirmCloseDialog.close();
  reset();

});


/*form submission */
taskForm.addEventListener("submit", (e) => {

  e.preventDefault();
  addOrUpdateTask();

});