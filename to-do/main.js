// 할 일 목록 (LocalStorage에 저장)
const STORAGE_KEY = 'todos';
let todos = loadTodos();
let nextId = todos.reduce((max, item) => Math.max(max, item.id), 0) + 1;
let currentFilter = 'all'; // 'all' | 'active' | 'completed'

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return []; // 저장된 값이 깨져 있으면 빈 목록으로 시작
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function initApp() {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  // 추가 버튼 클릭 + Enter 키 모두 form submit으로 처리
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    addTodo(input);
  });

  // 체크박스 토글 (이벤트 위임)
  list.addEventListener('change', (event) => {
    if (!event.target.classList.contains('todo-checkbox')) return;
    const id = Number(event.target.closest('.todo-item').dataset.id);
    toggleTodo(id);
  });

  // 삭제 버튼 (이벤트 위임)
  list.addEventListener('click', (event) => {
    if (!event.target.classList.contains('delete-button')) return;
    const id = Number(event.target.closest('.todo-item').dataset.id);
    deleteTodo(id);
  });

  // 필터 버튼
  document.getElementById('filters').addEventListener('click', (event) => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    setFilter(button.dataset.filter);
  });

  // 완료된 항목 일괄 삭제
  document.getElementById('clear-completed').addEventListener('click', clearCompleted);

  render();
}

function addTodo(input) {
  const text = input.value.trim();

  if (text === '') {
    alert('할 일을 입력하세요');
    input.focus();
    return;
  }

  if (todos.some((item) => item.text === text)) {
    alert('이미 등록된 할 일입니다');
    input.focus();
    return;
  }

  todos.push({ id: nextId++, text, completed: false });
  saveTodos();
  input.value = '';
  input.focus();
  render();
}

function toggleTodo(id) {
  const todo = todos.find((item) => item.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter((item) => item.id !== id);
  saveTodos();
  render();
}

function clearCompleted() {
  todos = todos.filter((item) => !item.completed);
  saveTodos();
  render();
}

function setFilter(filter) {
  currentFilter = filter;
  render();
}

function getVisibleTodos() {
  if (currentFilter === 'active') return todos.filter((item) => !item.completed);
  if (currentFilter === 'completed') return todos.filter((item) => item.completed);
  return todos;
}

function render() {
  const list = document.getElementById('todo-list');
  list.innerHTML = '';

  // 선택된 필터 버튼 강조
  document.querySelectorAll('.filter-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === currentFilter);
  });

  getVisibleTodos().forEach((todo) => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');
    li.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text; // textContent로 HTML 삽입 방지

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.setAttribute('aria-label', '삭제');
    deleteButton.textContent = '✕';

    li.append(checkbox, span, deleteButton);
    list.appendChild(li);
  });

  renderStats();
}

function renderStats() {
  const stats = document.getElementById('todo-stats');
  const total = todos.length;
  const done = todos.filter((item) => item.completed).length;
  stats.textContent = `전체 ${total}개, 완료 ${done}개`;

  // 완료된 항목이 없으면 일괄 삭제 버튼 비활성화
  document.getElementById('clear-completed').disabled = done === 0;
}

initApp();
