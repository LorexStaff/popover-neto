/**
 * @jest-environment jsdom
 */

import Popover from "../src/Popover.js";

jest.useFakeTimers();

describe("Popover DOM Tests (JSDOM)", () => {
  let container;
  let button;
  let popoverInstance;

  beforeEach(() => {
    container = document.createElement("div");
    container.style.margin = "200px auto";
    container.style.width = "300px";
    container.style.textAlign = "center";
    document.body.appendChild(container);

    button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-lg btn-danger";
    button.setAttribute("data-toggle", "popover");
    button.setAttribute("title", "Popover title");
    button.setAttribute(
      "data-content",
      "And here's some amazing content. It's very engaging. Right?"
    );
    button.textContent = "Click to toggle popover";

    container.appendChild(button);

    popoverInstance = new Popover(button, {
      title: button.getAttribute("title"),
      content: button.getAttribute("data-content"),
      placement: "top",
      container: document.body,
    });

    document.addEventListener("click", (e) => {
      if (!button.contains(e.target) && popoverInstance.isOpen) {
        popoverInstance.hide();
      }
    });
  });

  afterEach(() => {
    document.body.innerHTML = "";
    jest.clearAllTimers();
  });

  test("popover should not exist initially", () => {
    expect(document.querySelector(".popover")).toBeNull();
  });

  test("should show popover on first click", () => {
    button.click();

    const popover = document.querySelector(".popover");
    expect(popover).not.toBeNull();
    expect(popover.style.opacity).toBe("0");

    jest.runAllTimers();

    expect(popover.style.opacity).toBe("1");
    expect(popover.querySelector(".popover-header").textContent).toBe(
      "Popover title"
    );
    expect(popover.querySelector(".popover-body").textContent).toBe(
      "And here's some amazing content. It's very engaging. Right?"
    );
  });

  test("should hide popover on second click", () => {
    button.click();
    expect(document.querySelector(".popover")).not.toBeNull();

    button.click();
    expect(document.querySelector(".popover")).toBeNull();
  });

  test("should toggle popover on multiple clicks", () => {
    button.click();
    expect(document.querySelector(".popover")).not.toBeNull();

    button.click();
    expect(document.querySelector(".popover")).toBeNull();

    button.click();
    jest.runAllTimers();
    expect(document.querySelector(".popover")).not.toBeNull();
  });

  test("should set aria-expanded correctly", () => {
    expect(button.getAttribute("aria-expanded")).toBeNull();

    button.click();
    jest.runAllTimers();
    expect(button.getAttribute("aria-expanded")).toBe("true");

    button.click();
    expect(button.getAttribute("aria-expanded")).toBe("false");
  });

  test("should close when clicking outside", () => {
    button.click();
    jest.runAllTimers();
    expect(document.querySelector(".popover")).not.toBeNull();

    document.body.click();

    expect(document.querySelector(".popover")).toBeNull();
  });
});
