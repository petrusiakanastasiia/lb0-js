const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
};

const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');
const inputTodo = document.getElementById('input-todo');

function newTodo() {
  const todoText = inputTodo.value;
  if (!todoText) return;

  const li = document.createElement('li');
  li.className = classNames.TODO_ITEM;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = classNames.TODO_CHECKBOX;

  checkbox.addEventListener('change', updateCounts);

  const span = document.createElement('span');
  span.className = classNames.TODO_TEXT;
  span.textContent = todoText;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = classNames.TODO_DELETE;
  deleteBtn.textContent = '❌';
  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateCounts();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  list.appendChild(li);

  updateCounts();
}

function updateCounts() {
  const total = list.children.length;
  const unchecked = list.querySelectorAll('input[type="checkbox"]:not(:checked)').length;

  itemCountSpan.textContent = total;
  uncheckedCountSpan.textContent = unchecked;
}

