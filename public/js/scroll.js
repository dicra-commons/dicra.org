document.addEventListener('DOMContentLoaded', () => {
  // Select all menu links with href starting with #
  const links = document.querySelectorAll(
    '#mainmenu a[href^="#"], .btn-main[href^="#"]'
  );

  links.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);

      if (target) {
        // Smooth scroll to target
        window.scrollTo({
          top: target.offsetTop, // adjust offset for header height
          behavior: 'smooth',
        });
      }
    });
  });
});
