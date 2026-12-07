import "../js/slide-menu.js";
import { MobileMenuModule } from "../js/modules/mobile-menu.js";

const markup = `
<header>
  <button type="button" class="uq-header__toggle-menu-button slide-menu__control" data-target="global-mobile-nav" data-action="smartToggle">Menu</button>
  <nav class="slide-menu" id="global-mobile-nav" aria-label="primary navigation mobile">
    <ul class="uq-header__nav-mobile-list">
      <li class="uq-header__nav-mobile-item"><a class="uq-header__nav-mobile-home" href="/home">UQ home</a></li>
      <li class="uq-header__nav-mobile-item">
        <a class="uq-header__nav-mobile-audience-link" href="/study">Study</a>
        <ul class="uq-header__nav-mobile-list">
          <li class="uq-header__nav-mobile-item"><a class="uq-header__nav-mobile-link" href="/study/a">Option A</a></li>
          <li class="uq-header__nav-mobile-item"><a class="uq-header__nav-mobile-link is-active" href="/study/b">Option B</a></li>
        </ul>
      </li>
      <li class="uq-header__nav-mobile-item"><a class="uq-header__nav-mobile-link" href="/research">Research</a></li>
    </ul>
  </nav>
</header>`;

const flush = () => vi.advanceTimersByTime(400);

describe("MobileMenuModule accessibility", () => {
  let menu;
  let study;
  let slide;

  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = markup;
    new MobileMenuModule(document.querySelector("header"), vi.fn());
    menu = document.getElementById("global-mobile-nav");
    slide = menu._slideMenu;
    study = menu.querySelector('a[href="/study"]');
  });

  afterEach(() => vi.useRealTimers());

  it("removes the collapsed menu from focus and the accessibility tree until opened", () => {
    expect(menu).toHaveAttribute("inert");
    slide.open();
    expect(menu).not.toHaveAttribute("inert");
    slide.close();
    flush();
    expect(menu).toHaveAttribute("inert");
  });

  it("keeps nested list markup for the hierarchy", () => {
    expect(study.parentElement.querySelector(":scope > ul")).not.toBeNull();
  });

  it("exposes submenu triggers and back controls as buttons with expanded state", () => {
    expect(study).toHaveAttribute("role", "button");
    expect(study).toHaveAttribute("aria-expanded", "false");

    const back = menu.querySelector(".slide-menu__backlink");
    expect(back).toHaveAttribute("role", "button");
    expect(back.tabIndex).toBe(0);
    expect(back).toHaveAttribute("aria-label", "Back to Study");
  });

  it("activates controls with Space and Enter", () => {
    const back = menu.querySelector(".slide-menu__backlink");
    const onClick = vi.fn();
    back.addEventListener("click", onClick);

    back.dispatchEvent(
      new KeyboardEvent("keydown", { key: " ", bubbles: true }),
    );
    back.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("updates aria-expanded, hides the previous level and moves focus on drill in and out", () => {
    slide.open();
    slide.isAnimating = false; // jsdom never fires transitionend
    study.click();
    expect(study).toHaveAttribute("aria-expanded", "true");
    flush();

    const back = menu.querySelector(".slide-menu__backlink");
    expect(back).toHaveFocus();
    expect(study).toHaveAttribute("inert");
    expect(
      menu.querySelector('a[href="/research"]').closest("li"),
    ).toHaveAttribute("inert");
    expect(
      menu.querySelector('a[href="/study/a"]').closest("li"),
    ).not.toHaveAttribute("inert");

    slide.isAnimating = false;
    back.click();
    flush();
    expect(study).toHaveFocus();
    expect(
      menu.querySelector('a[href="/research"]').closest("li"),
    ).not.toHaveAttribute("inert");
  });

  it("limits reachability to the deepest level when auto-opened to a nested page", () => {
    // Auto-open (navigateTo) marks every list on the path active, including the root
    const root = menu.querySelector(".slide-menu__slider > ul");
    const submenu = study.parentElement.querySelector(":scope > ul");
    [root, submenu].forEach((list) =>
      list.classList.add("slide-menu__submenu--active"),
    );
    slide.level = 1;
    slide.open();
    flush();

    expect(
      menu.querySelector('a[href="/study/a"]').closest("li"),
    ).not.toHaveAttribute("inert");
    expect(
      menu.querySelector('a[href="/research"]').closest("li"),
    ).toHaveAttribute("inert");
    expect(study).toHaveAttribute("inert");
  });

  it("marks only the current page with aria-current", () => {
    const current = menu.querySelectorAll("[aria-current]");
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAttribute("href", "/study/b");
    expect(current[0]).toHaveAttribute("aria-current", "page");
  });
});
