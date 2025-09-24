
document.addEventListener('DOMContentLoaded', () => {
  const bulb = document.getElementById('bombillo');
  const btnOn = document.getElementById('btnOn');
  const btnOff = document.getElementById('btnOff');

  if (!bulb) return;

  btnOn?.addEventListener('click', () => {
    bulb.src = '../images/pic_bulbon.gif';
  });

  btnOff?.addEventListener('click', () => {
    bulb.src = '../images/pic_bulboff.gif';
  });
});
