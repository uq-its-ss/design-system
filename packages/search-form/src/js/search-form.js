"use strict";

/**
 * @file
 * Search form behaviour.
 */
class SearchForm {
  constructor(el) {
    this.el = el;
    const textInput = el.querySelector(
      '.uq-search-form__input > input[type="search"]',
    );
    const clearButton = el.querySelector(".uq-search-form__clear");

    if (!textInput || !clearButton) return;

    textInput.addEventListener("input", () => {
      clearButton.classList.toggle("hidden", textInput.value.length === 0);
    });

    clearButton.addEventListener("click", (event) => {
      event.preventDefault();
      textInput.value = "";
      textInput.focus();
      clearButton.classList.add("hidden");
    });
  }
}

export default SearchForm;
