document.addEventListener('DOMContentLoaded', () => {
  const widget = document.getElementById('donation-widget');
  if (!widget) return;

  const tabs = widget.querySelectorAll('.donate-tab');
  const panels = widget.querySelectorAll('.donate-method-panel');
  const feedbackEl = document.getElementById('donation-feedback');
  const copyButtons = widget.querySelectorAll('[data-copy-target]');

  const activateMethod = (method) => {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.donateTab === method;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    panels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.donatePanel === method);
    });

    if (feedbackEl) {
      feedbackEl.textContent = '';
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const method = tab.dataset.donateTab;
      if (method) activateMethod(method);
    });
  });

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (!targetEl) return;

      const textToCopy = targetEl.textContent.trim();
      const label = btn.dataset.copyLabel || 'Dato';

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.textContent;
        btn.textContent = 'Copiado';
        if (feedbackEl) {
          feedbackEl.textContent = `${label} copiado al portapapeles.`;
        }
        setTimeout(() => {
          btn.textContent = originalText;
        }, 1800);
      } catch {
        if (feedbackEl) {
          feedbackEl.textContent = `No se pudo copiar automáticamente; selecciona ${label.toLowerCase()} manualmente.`;
        }
      }
    });
  });
});