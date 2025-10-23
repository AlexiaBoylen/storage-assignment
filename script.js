document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('username');
  const saveButton = document.getElementById('saveBtn');
  const clearButton = document.getElementById('clearBtn');
  const display = document.getElementById('display-name');

  const savedName = localStorage.getItem('username');
  if (savedName) {
    display.textContent = `Welcome back, ${savedName}!`;
  }

  saveButton.addEventListener('click', () => {
    const name = input.value.trim();
    if (name) {
      localStorage.setItem('username', name);
      display.textContent = `Saved name: ${name}`;
      input.value = '';
    } else {
      display.textContent = 'Please enter a name.';
    }
  });

  clearButton.addEventListener('click', () => {
    localStorage.removeItem('username');
    display.textContent = '';
    input.value = '';
  });
});
