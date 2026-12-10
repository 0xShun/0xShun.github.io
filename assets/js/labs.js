(() => {
  const dialog = document.querySelector('#lab-description-dialog');
  const description = document.querySelector('#lab-description-text');
  const closeButton = dialog?.querySelector('.lab-description-close');

  if (!(dialog instanceof HTMLDialogElement) || !description || !closeButton) {
    throw new Error('The lab description dialog is missing required elements.');
  }

  document.querySelectorAll('.lab-description-button').forEach(button => {
    button.addEventListener('click', () => {
      const serializedDescription = button.dataset.labDescription;

      if (!serializedDescription) {
        throw new Error('A lab description button is missing its description.');
      }

      description.textContent = JSON.parse(serializedDescription);
      dialog.showModal();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
})();
