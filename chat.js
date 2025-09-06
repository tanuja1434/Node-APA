const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

form.addEventListener('submit', e => {
  e.preventDefault();
  if (input.value.trim() === '') return;

  fetch('/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: input.value })
  });
  input.value = '';
});

const eventSource = new EventSource('/events');
eventSource.onmessage = e => {
  const div = document.createElement('div');
  div.textContent = e.data;
  messages.appendChild(div);
};
