//refresh ka js//
 function showSuccess(event) {
        event.preventDefault();
        let successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();

        
        document.querySelector('#successModal button[data-bs-dismiss="modal"]')
            .addEventListener('click', function () {
                location.reload();
            });
    }