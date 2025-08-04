const skillGain = document.querySelector('.skill-gain');
const computedWidth = window.getComputedStyle(skillGain).width;
skillGain.style.setProperty('target-width', computedWidth);
