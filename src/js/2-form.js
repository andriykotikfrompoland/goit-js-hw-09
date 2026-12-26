const formData = { email: '', message: '' };
const storageKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const emailInput = form.elements.email;
const messageInput = form.elements.message;

const savedState = JSON.parse(localStorage.getItem(storageKey));

formData.email = (savedState?.email ?? '').trim();
formData.message = (savedState?.message ?? '').trim();

emailInput.value = formData.email;
messageInput.value = formData.message;

form.addEventListener('input', event => {
  const { name, value } = event.target;
  if (name !== 'email' && name !== 'message') return;

  formData[name] = value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  formData.email = emailInput.value.trim();
  formData.message = messageInput.value.trim();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log({ ...formData });
  localStorage.removeItem(storageKey);
  form.reset();
  formData.email = '';
  formData.message = '';
});
