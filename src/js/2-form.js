const formState = { email: '', message: '' };
const storageKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const emailInput = form.elements.email;
const messageInput = form.elements.message;

const savedState = JSON.parse(localStorage.getItem(storageKey));

formState.email = (savedState?.email ?? '').trim();
formState.message = (savedState?.message ?? '').trim();

emailInput.value = formState.email;
messageInput.value = formState.message;

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name !== 'email' && name !== 'message') return;

  formState[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  formState.email = emailInput.value.trim();
  formState.message = messageInput.value.trim();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formState });
  localStorage.removeItem(storageKey);
  form.reset();
  formState.email = '';
  formState.message = '';
});
