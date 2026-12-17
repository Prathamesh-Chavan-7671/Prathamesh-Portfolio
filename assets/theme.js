try {
  document.documentElement.dataset.theme = localStorage.getItem('portfolio-theme') || 'dark';
} catch {
  document.documentElement.dataset.theme = 'dark';
}

const control = document.createElement('script');
control.type = 'module';
control.src = '/src/theme.tsx';
document.head.appendChild(control);
