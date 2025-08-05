class Popover {
  constructor(element, options = {}) {
    this.element = element;
    this.title =
      options.title ||
      element.getAttribute("data-title") ||
      element.getAttribute("title");
    this.content = options.content || element.getAttribute("data-content");
    this.placement =
      options.placement || element.getAttribute("data-placement") || "top";
    this.container = options.container || document.body;

    this.popoverElement = null;
    this.isOpen = false;

    this.init();
  }

  init() {
    if (!this.title && !this.content) return;

    this.element.setAttribute("aria-describedby", "popover");
    this.element.addEventListener("click", (e) => {
      e.preventDefault();
      this.toggle();
    });
  }

  show() {
    if (this.isOpen) return;
    this.create();
    this.container.appendChild(this.popoverElement);
    this.position();
    this.isOpen = true;
    this.element.setAttribute("aria-expanded", "true");
  }

  hide() {
    if (!this.isOpen || !this.popoverElement) return;

    if (this.popoverElement.parentNode) {
      this.popoverElement.parentNode.removeChild(this.popoverElement);
    }

    this.popoverElement = null;
    this.isOpen = false;
    this.element.setAttribute("aria-expanded", "false");
  }

  toggle() {
    this.isOpen ? this.hide() : this.show();
  }

  create() {
    const id = `popover-${Math.random().toString(36).substr(2, 10)}`;

    this.popoverElement = document.createElement("div");
    this.popoverElement.className = "popover";
    this.popoverElement.setAttribute("role", "tooltip");
    this.popoverElement.id = id;

    const arrow = document.createElement("div");
    arrow.className = "arrow";
    this.popoverElement.appendChild(arrow);

    if (this.title) {
      const header = document.createElement("h3");
      header.className = "popover-header";
      header.textContent = this.title;
      this.popoverElement.appendChild(header);
    }

    const body = document.createElement("div");
    body.className = "popover-body";
    body.textContent = this.content;
    this.popoverElement.appendChild(body);

    this.popoverElement.style.opacity = "0";
    this.popoverElement.style.transition = "opacity 0.3s";
    this.popoverElement.style.position = "absolute";
    this.popoverElement.style.zIndex = "1000";
  }

  position() {
    if (!this.popoverElement || !this.element) return;

    const elemRect = this.element.getBoundingClientRect();
    const popoverRect = this.popoverElement.getBoundingClientRect();

    let top, left;
    const elemCenterX = elemRect.left + elemRect.width / 2;
    const popoverOffsetX = popoverRect.width / 2;

    switch (this.placement) {
      case "top":
      default:
        top = elemRect.top - popoverRect.height - 10;
        left = elemCenterX - popoverOffsetX;
        break;
    }

    this.popoverElement.style.top = `${top + window.scrollY}px`;
    this.popoverElement.style.left = `${left}px`;

    setTimeout(() => {
      if (this.popoverElement) {
        this.popoverElement.style.opacity = "1";
      }
    }, 10);
  }
}

export default Popover;
