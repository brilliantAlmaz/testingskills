document.addEventListener("DOMContentLoaded", () => {

   const themes = document.querySelectorAll('.theme__item ');
   const underthemes = document.querySelectorAll('.undertheme__item')
   const texts = document.querySelectorAll('.text__item')

   themes.forEach(theme => theme.addEventListener('click', () => {
      // hide all items
      hideElems(texts)
      disactivateElems(texts)

      hideElems(underthemes)
      disactivateElems(underthemes)

      // remove all themese active state
      disactivateElems(themes)
      theme.classList.add('active');

      // add the clicked theme class 'active'
      // underthemes
      let firstUndertheme = false;
      underthemes.forEach(under => {
         if (under.dataset.theme == theme.dataset.id) {
            if (!firstUndertheme) {
               under.dispatchEvent(new Event('click'))
               firstUndertheme = true;
            }
            // show all underthemes that are linked to theme
            under.classList.add('shown');
         }
      })

   }))
   underthemes.forEach(under => under.addEventListener('click', () => {
      disactivateElems(underthemes);
      under.classList.add('active');

      hideElems(texts);

      const textIndex = Array.from(texts).findIndex(txt => txt.dataset.undertheme == under.dataset.id && txt.dataset.theme == under.dataset.theme)

      texts[textIndex].classList.add('shown')
   }))

   function hideElems(elems) {
      elems.forEach(u => u.classList.remove('shown'))
   }
   function disactivateElems(elems) {
      elems.forEach(u => u.classList.remove('active'))
   }

})