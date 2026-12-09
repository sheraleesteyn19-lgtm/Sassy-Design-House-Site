document.querySelectorAll('.staircase li').forEach((item, index) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.staircase li')
      .forEach(el => el.classList.remove('active'));

    item.classList.add('active');

    // Example navigation
    const pages = ['home','about','services','portfolio','contact'];
    document.getElementById(pages[index])
      .scrollIntoView({ behavior: 'smooth' });
  });
});
