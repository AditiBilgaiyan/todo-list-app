const addBtn = document.querySelector('#addBtn');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');

addBtn.addEventListener('click', function() {
  const taskValue = taskInput.value;

  if(taskValue === '') {
    alert("Kuch likho pehle!");
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskValue;

  // delete button banao
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑';
  deleteBtn.classList.add('delete-btn');

  deleteBtn.addEventListener('click', function() {
    li.remove();
  });

  li.appendChild(deleteBtn);

  // complete toggle
  li.addEventListener('click', function() {
    li.classList.toggle('completed');
  });

  taskList.appendChild(li);
  taskInput.value = '';
});