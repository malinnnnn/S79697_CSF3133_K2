document.addEventListener('DOMContentLoaded', () => {
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  const navbarCollapse = document.getElementById('navbarContent');
  const navLinks = document.querySelectorAll('#navbarContent .nav-link, #navbarContent .btn');
  if (navbarCollapse && window.bootstrap) {
    const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapse.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  const sections = document.querySelectorAll('header[id], section[id]');
  const menuLinks = document.querySelectorAll('#mainNav .nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = 'home';
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    menuLinks.forEach((link) => {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  });

  const roomSelect = document.getElementById('roomType');
  const selectRoomButtons = document.querySelectorAll('.select-room-btn');
  selectRoomButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosenRoom = button.getAttribute('data-room');
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  const claimOfferBtn = document.getElementById('claimOfferBtn');
  const offerModalEl = document.getElementById('offerModal');
  if (claimOfferBtn && offerModalEl && window.bootstrap) {
    claimOfferBtn.addEventListener('click', () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = 'Sea View Deluxe';
      }
    });
  }

  const bookingForm = document.getElementById('bookingForm');
  const successAlert = document.getElementById('bookingSuccessAlert');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add('was-validated');
        return;
      }

      bookingForm.classList.remove('was-validated');
      bookingForm.reset();

      if (successAlert) {
        successAlert.classList.remove('d-none');
        successAlert.classList.add('show');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
});
