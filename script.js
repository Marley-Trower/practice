
    

    (function () {
        const btn = document.getElementById('btnGreet');
        const title = document.getElementById('siteTitle');
        if (btn && title) {
          btn.addEventListener('click', () => {
            title.textContent = title.textContent.trim() === 'Marley' ? 'Bob' : 'Marley';
          });
        }
      })();
 