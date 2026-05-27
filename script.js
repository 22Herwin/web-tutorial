function copyToClipboard(button, text) {
  navigator.clipboard.writeText(text).then(() => {
    const originalText = button.textContent;
    button.textContent = 'Copied!';
    button.classList.add('bg-green-500');
    button.classList.remove('bg-blue-500');

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('bg-green-500');
      button.classList.add('bg-blue-500');
    }, 2000);
  });
}

function toggleComplete(button) {
  const card = button.closest('.step-card');
  card.classList.toggle('completed');

  const indicator = button.querySelector('.checkbox-indicator');
  if (card.classList.contains('completed')) {
    indicator.innerHTML = '<svg class="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>';
    indicator.classList.remove('border-gray-400');
    indicator.classList.add('border-green-500', 'bg-green-50');
    button.querySelector('.btn-label').textContent = 'Completed';
    button.classList.add('text-green-700', 'bg-green-50');
    button.classList.remove('text-gray-700', 'bg-gray-100');
  } else {
    indicator.innerHTML = '';
    indicator.classList.remove('border-green-500', 'bg-green-50');
    indicator.classList.add('border-gray-400');
    button.querySelector('.btn-label').textContent = 'Mark as complete';
    button.classList.remove('text-green-700', 'bg-green-50');
    button.classList.add('text-gray-700', 'bg-gray-100');
  }

  updateProgress();
}

function updateProgress() {
  const totalSteps = document.querySelectorAll('.step-card').length;
  const completedSteps = document.querySelectorAll('.step-card.completed').length;
  const percentage = totalSteps === 0 ? 0 : (completedSteps / totalSteps) * 100;
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');

  if (!progressBar || !progressText) {
    return;
  }

  progressBar.style.width = percentage + '%';
  progressText.textContent = `${completedSteps}/${totalSteps} completed`;
}

function initStepPager() {
  const steps = Array.from(document.querySelectorAll('.step-card'));
  const controls = document.querySelector('[data-step-controls]');
  if (!steps.length || !controls) {
    return;
  }

  const prevButton = controls.querySelector('[data-step-prev]');
  const nextButton = controls.querySelector('[data-step-next]');
  const counter = controls.querySelector('[data-step-counter]');
  let currentIndex = 0;

  const setButtonState = (button, isDisabled) => {
    if (!button) {
      return;
    }
    button.disabled = isDisabled;
    button.classList.toggle('opacity-50', isDisabled);
    button.classList.toggle('cursor-not-allowed', isDisabled);
  };

  const showStep = (index) => {
    if (index < 0 || index >= steps.length) {
      return;
    }
    currentIndex = index;
    steps.forEach((step, stepIndex) => {
      const isActive = stepIndex === currentIndex;
      step.style.display = isActive ? '' : 'none';
      step.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    if (counter) {
      counter.textContent = `Step ${currentIndex + 1} of ${steps.length}`;
    }

    setButtonState(prevButton, currentIndex === 0);
    setButtonState(nextButton, currentIndex === steps.length - 1);
  };

  const showById = (id) => {
    const index = steps.findIndex(step => step.id === id);
    if (index !== -1) {
      showStep(index);
    }
  };

  if (prevButton) {
    prevButton.addEventListener('click', () => showStep(currentIndex - 1));
  }
  if (nextButton) {
    nextButton.addEventListener('click', () => showStep(currentIndex + 1));
  }

  window.stepPager = {
    showById,
    showByIndex: showStep
  };

  const initialHash = window.location.hash.replace('#', '');
  if (initialHash) {
    showById(initialHash);
  } else {
    showStep(0);
  }
}

function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') {
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        if (target.classList.contains('step-card') && window.stepPager && typeof window.stepPager.showById === 'function') {
          window.stepPager.showById(target.id);
        }
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-target]').forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-copy-target');
      if (!targetId) {
        return;
      }
      const source = document.getElementById(targetId);
      if (!source) {
        return;
      }
      const text = source.textContent.trim();
      if (text) {
        copyToClipboard(button, text);
      }
    });
  });
}

function loadComponent(slot) {
  const src = slot.getAttribute('data-src');
  if (!src) {
    return Promise.resolve();
  }

  return fetch(src)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Failed to load ${src}: ${response.status}`);
      }
      return response.text();
    })
    .then(html => {
      slot.innerHTML = html;
    })
    .catch(error => {
      console.error(error);
      slot.innerHTML = '<p class="text-sm text-red-600">Failed to load component.</p>';
    });
}

function loadAllComponents() {
  const slots = Array.from(document.querySelectorAll('[data-component][data-src]'));
  return Promise.all(slots.map(loadComponent));
}

function initInteractions() {
  updateProgress();
  initStepPager();
  initSmoothScrolling();
  initCopyButtons();
}

document.addEventListener('DOMContentLoaded', () => {
  loadAllComponents().then(initInteractions);
});