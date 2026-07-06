 const buttons = document.querySelectorAll('.domaine');
  const descriptions = document.querySelectorAll('.description');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const isActive = btn.classList.contains('active');
      buttons.forEach(b => b.classList.remove('active'));
      descriptions.forEach(d => d.classList.remove('visible'));
      if (!isActive) {
        btn.classList.add('active');
        document.getElementById(targetId).classList.add('visible');
      }
    });
  });

