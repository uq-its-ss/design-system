import "./search-form.scss";
import { SearchForm as SearchFormComponent } from "@uqds/search-form/src/js/main";
import { initJs } from "../../../lib/initJs";

export default {
  title: "Components/Form/Search form",
  decorators: [
    (storyFn) =>
      initJs(storyFn, (component) => {
        component.querySelectorAll(".uq-search-form").forEach((form) => {
          new SearchFormComponent(form);
        });
      }),
  ],
  parameters: {
    layout: "padded",
  },
  render: () => `
    <form class="uq-form" role="search">
      <div style="padding: 2rem;">
        <div class="uq-search-form">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
        </div>
        <br>
        <div class="uq-search-form">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
        </div>
        <br>
        <div class="uq-search-form">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
          <div class="uq-search-form__scope">
            <select id="search-scope" name="search-scope">
              <option value="1">about.uq.edu.au</option>
              <option value="2">uq.edu.au</option>
            </select>
          </div>
        </div>
      </div>

      <div style="background-color: #51247a; padding: 2rem;">
        <div class="uq-search-form uq-search-form--on-purple">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
        </div>
        <br>
        <div class="uq-search-form uq-search-form--on-purple">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
        </div>
        <br>
        <div class="uq-search-form uq-search-form--on-purple">
          <div class="uq-search-form__search">
            <div class="uq-search-form__input">
              <label class="sr-only" for="search">Search</label>
              <input id="search" type="search" name="search" placeholder="Search by keyword">
              <button class="uq-search-form__clear hidden"><span class="uq-icon uq-icon--standard--close"></span> <span class="sr-only">Clear</span></button>
            </div>
            <button type="submit" class="uq-button"><span class="uq-icon uq-icon--standard--search"></span> <span class="uq-search-form__submit-label">Search</span></button>
          </div>
          <div class="uq-search-form__scope">
            <select id="search-scope" name="search-scope">
              <option value="1">https://www.about.uq.edu.au</option>
              <option value="2">uq.edu.au</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  `,
};

export const SearchForm = {};
