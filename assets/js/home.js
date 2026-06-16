const normalText = document.querySelector('.normal');
const dealText = document.querySelector('.text');

let showNormal = true;

dealText.style.display = 'none';

setInterval(() => {
  if (showNormal) {
    normalText.style.display = 'none';
    dealText.style.display = 'block';
  } else {
    normalText.style.display = 'block';
    dealText.style.display = 'none';
  }
  showNormal = !showNormal;
}, 5000); 
