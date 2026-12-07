const topic = document.querySelector('#topic');
const business = document.querySelector('#business');
const tone = document.querySelector('#tone');
const caption = document.querySelector('#caption');
const status = document.querySelector('#status');

document.querySelector('#generate').addEventListener('click', () => {
  const subject = topic.value.trim();
  if (!subject) {
    caption.textContent = 'Add a product, service or offer above to create a draft.';
    topic.focus();
    return;
  }
  const openings = {
    'Friendly and welcoming': 'A little something we think you’ll love:',
    'Bold and playful': 'Your next favourite might just be here:',
    'Premium and minimal': 'A closer look at what we do.'
  };
  const audience = business.value.toLowerCase();
  caption.textContent = `${openings[tone.value]} ${subject}. We’re here to make your ${audience} experience a good one. Get in touch or drop by to find out more.`;
  status.textContent = 'Draft created — review details before publishing.';
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(caption.textContent);
    status.textContent = 'Copied.';
  } catch {
    status.textContent = 'Select and copy the draft manually.';
  }
});

const checks = [...document.querySelectorAll('.check input')];
const progress = document.querySelector('#progress');
checks.forEach(box => box.addEventListener('change', () => {
  const done = checks.filter(item => item.checked).length;
  progress.textContent = `${done} / ${checks.length}`;
}));
