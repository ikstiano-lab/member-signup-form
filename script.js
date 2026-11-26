const form = document.getElementById('signup-form');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');

const SUPABASE_URL = 'https://xhqieofpqxvgtcxsvwwv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_IXKnXKdEWD-jEhufw89qHw_v82DH9U3';

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';
  statusMessage.textContent = '';
  statusMessage.className = 'status-message';

  const payload = {
    'full_name': document.getElementById('full-name').value.trim(),
    'address': document.getElementById('address').value.trim(),
    'contact-no': Number(document.getElementById('contact-no').value.replace(/\s+/g, '')),
    'vehicle-brand': document.getElementById('vehicle-brand').value.trim(),
    'license-plate': document.getElementById('license-plate').value.trim(),
    'member-no': document.getElementById('member-no').value.trim()
  };

  try {
    // Send directly to Supabase REST API using standard browser fetch
    const response = await fetch(`${SUPABASE_URL}/rest/v1/sign%20up`, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY,
        'Authorization': `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Status ${response.status}: ${errorText}`);
    }

    statusMessage.textContent = 'Success! Your registration has been saved.';
    statusMessage.classList.add('success');
    form.reset();

  } catch (err) {
    statusMessage.textContent = 'Error: ' + err.message;
    statusMessage.classList.add('error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Complete Sign Up';
  }
});
