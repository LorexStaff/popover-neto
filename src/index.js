import Popover from './Popover.js';
import '../src/styles.css';

document.addEventListener('DOMContentLoaded', () => {
  const popoverTriggers = document.querySelectorAll('[data-toggle="popover"]');

  const popovers = Array.from(popoverTriggers).map((trigger) => {
    const popover = new Popover(trigger, {
      title: trigger.getAttribute('title'),
      content: trigger.getAttribute('data-content'),
      placement: 'top',
      container: document.body,
    });

    document.addEventListener('click', (e) => {
      if (!trigger.contains(e.target) && popover.isOpen) {
        popover.hide();
      }
    });

    return popover;
  });
});