const dialog = document.getElementById('infoDialog');
    const openDialogBtn = document.getElementById('openDialogBtn');
    const closeDialogBtn = document.getElementById('closeDialogBtn');
    const alertBtn = document.getElementById('alertBtn');
    const toggleDetailsBtn = document.getElementById('toggleDetailsBtn');
    const detailsEl = document.querySelector('details');

    openDialogBtn.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        alert('The <dialog> API is not supported in this browser.');
      }
    });

    closeDialogBtn.addEventListener('click', () => {
      dialog.close();
    });

    alertBtn.addEventListener('click', () => {
      alert('You clicked an action inside the dialog!');
    });

    toggleDetailsBtn.addEventListener('click', () => {
      detailsEl.open = !detailsEl.open;
    });