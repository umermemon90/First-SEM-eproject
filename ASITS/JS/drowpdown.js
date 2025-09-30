 // drowpdown js //
 let collapses = document.querySelectorAll('.collapse');
    for (let i = 0; i < collapses.length; i++) {
      collapses[i].addEventListener('show.bs.collapse', function () {
        for (let j = 0; j < collapses.length; j++) {
          if (collapses[j] !== collapses[i]) {
            collapses[j].classList.remove('show');
          }
        }
      });
    }