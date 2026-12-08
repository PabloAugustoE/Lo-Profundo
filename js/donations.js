document.addEventListener('DOMContentLoaded', () => {
  const widget = document.getElementById('donation-widget');
  if (!widget) return;

  const freqButtons = widget.querySelectorAll('.freq-btn');
  const amountButtons = widget.querySelectorAll('.amount-btn');
  const customInput = widget.querySelector('#custom-donation-amount');
  const submitBtn = widget.querySelector('#donation-submit-btn');
  const feedbackEl = widget.querySelector('#donation-feedback');

  let frequency = 'once'; // 'once' | 'monthly'
  let selectedAmount = 10;

  const updateFeedback = () => {
    if (!feedbackEl) return;
    const labelFreq = frequency === 'monthly' ? 'al mes' : 'de aporte único';
    feedbackEl.textContent = selectedAmount > 0
      ? `Seleccionado: $${selectedAmount} USD ${labelFreq}`
      : 'Ingresa o selecciona un monto válido para continuar.';
  };

  // Alternar frecuencia (Único / Mensual)
  freqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      freqButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      frequency = btn.dataset.freq || 'once';
      updateFeedback();
    });
  });

  // Seleccionar monto predefinido
  amountButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      amountButtons.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedAmount = Number(btn.dataset.amount || 0);
      if (customInput) customInput.value = '';
      updateFeedback();
    });
  });

  // Monto personalizado
  customInput?.addEventListener('input', () => {
    const val = parseFloat(customInput.value);
    amountButtons.forEach((b) => b.classList.remove('is-selected'));
    selectedAmount = Number.isFinite(val) && val > 0 ? val : 0;
    updateFeedback();
  });

  // Acción al enviar (puedes conectar aquí tu checkout de Stripe, PayPal, LemonSqueezy o página apoyar.html)
  submitBtn?.addEventListener('click', () => {
    if (!selectedAmount || selectedAmount <= 0) {
      if (feedbackEl) {
        feedbackEl.textContent = 'Por favor elige o escribe un monto mayor a $0.';
      }
      customInput?.focus();
      return;
    }

    // Ejemplo de redirección con parámetros a apoyar.html o pasarela externa:
    const targetUrl = `apoyar.html?amount=${encodeURIComponent(selectedAmount)}&freq=${encodeURIComponent(frequency)}`;
    window.location.href = targetUrl;
  });

  updateFeedback();
});