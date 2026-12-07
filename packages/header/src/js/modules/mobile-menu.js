"use strict";

/* global SlideMenu */

/**
 * Mobile Menu Module
 * @file Handles SlideMenu integration and mobile navigation behavior
 * Isolates external SlideMenu dependency for easier maintenance
 */

// Slightly longer than the 0.3s slide transition in _component.scss
const TRANSITION_MS = 350;
const ACTIVE_LIST_CLASS = "slide-menu__submenu--active";

export class MobileMenuModule {
  /**
   * Creates a new MobileMenuModule instance
   * @param {HTMLElement} header - The header element
   * @param {Function} onOpening - Callback to notify coordinator when opening
   */
  constructor(header, onOpening) {
    this.header = header;
    this.onOpening = onOpening;
    this.slideMenu = null;
    this.menuElement = null;
    this.menuToggle = null;
    this.syncTimer = null;
    this.menuInertTimer = null;
    this.init();
  }

  /**
   * Initialize the mobile menu module
   * Checks for SlideMenu availability and element existence
   */
  init() {
    this.menuElement = document.getElementById("global-mobile-nav");
    this.menuToggle = this.header.querySelector(
      ".uq-header__toggle-menu-button",
    );

    // Exit early if SlideMenu library not available or element doesn't exist
    if (!this.menuElement || typeof SlideMenu === "undefined") {
      return;
    }

    this.initSlideMenu();
    this.initScrollReset();
    this.initToggleButton();
    this.enhanceBackButtons();
    this.initAccessibility();
  }

  /**
   * Initialize accessibility behavior for the SlideMenu
   * Exposes controls as buttons, hides unreachable menu levels from keyboard and
   * assistive technology, manages focus between levels, and marks the current page
   * @private
   */
  initAccessibility() {
    this.enhanceControls();
    this.markCurrentPage();

    this.menuElement.addEventListener(
      "click",
      (e) => this.handleControlClick(e),
      true,
    );
    this.menuElement.addEventListener("sm.open", () => this.handleMenuOpen());
    this.menuElement.addEventListener("sm.close", () => this.handleMenuClose());

    // The menu starts closed
    this.setInert(this.menuElement, true);
    this.syncLevels();
  }

  /**
   * Toggle the inert attribute (removes element from tab order and accessibility tree)
   * @param {HTMLElement} el - Element to update
   * @param {boolean} inert - Whether the element should be inert
   * @private
   */
  setInert(el, inert) {
    el.toggleAttribute("inert", inert);
  }

  /**
   * Give submenu triggers and back controls button semantics.
   * SlideMenu binds its handlers to the generated anchors, so they are kept as
   * anchors and exposed with role="button" rather than being replaced.
   * @private
   */
  enhanceControls() {
    const controls = [
      ...this.menuElement.querySelectorAll(".slide-menu__backlink"),
      ...Array.from(this.menuElement.querySelectorAll("a")).filter((a) =>
        this.isSubmenuTrigger(a),
      ),
    ];

    controls.forEach((control) => {
      control.setAttribute("role", "button");
      if (!control.hasAttribute("tabindex")) {
        control.setAttribute("tabindex", "0");
      }
      if (this.isSubmenuTrigger(control)) {
        control.setAttribute("aria-expanded", "false");
      } else {
        // Keeps the visible title inside the accessible name (WCAG 2.5.3)
        control.setAttribute(
          "aria-label",
          `Back to ${control.textContent.trim()}`,
        );
      }

      control.addEventListener("keydown", (e) => {
        // Anchors with an href already activate on Enter; Space needs help
        const isSpace = e.key === " " || e.key === "Spacebar";
        const isEnter = e.key === "Enter" && !control.hasAttribute("href");
        if (isSpace || isEnter) {
          e.preventDefault();
          control.click();
        }
      });
    });
  }

  /**
   * Whether an anchor opens a submenu
   * @param {HTMLElement} el - Element to test
   * @returns {boolean}
   * @private
   */
  isSubmenuTrigger(el) {
    return (
      el.tagName === "A" &&
      !el.classList.contains("slide-menu__backlink") &&
      Boolean(el.parentElement && el.parentElement.querySelector(":scope > ul"))
    );
  }

  /**
   * Expose the current page to assistive technology
   * Only the exact current page (.is-active) receives aria-current
   * @private
   */
  markCurrentPage() {
    this.menuElement.querySelectorAll("a").forEach((link) => {
      if (link.classList.contains("is-active")) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /**
   * The list currently shown to the user (root list or the deepest open submenu)
   * @returns {HTMLElement|null}
   * @private
   */
  getVisibleList() {
    const root = this.menuElement.querySelector(".slide-menu__slider > ul");
    const level = this.slideMenu ? this.slideMenu.level : 0;
    if (level === 0 || !root) return root;

    // SlideMenu's active class isn't reliable for indexing (auto-open also marks
    // the root list), so match the list whose nesting depth equals the level.
    const depth = (list) => {
      let count = 0;
      for (
        let el = list.parentElement.closest("ul");
        el && root.contains(el);
        el = el.parentElement.closest("ul")
      ) {
        count += 1;
      }
      return count;
    };
    const open = Array.from(
      this.menuElement.querySelectorAll(`.${ACTIVE_LIST_CLASS}`),
    );
    return open.find((list) => list !== root && depth(list) === level) || root;
  }

  /**
   * Make only the visible level reachable and keep aria-expanded in step
   * @private
   */
  syncLevels() {
    const visibleList = this.getVisibleList();
    if (!visibleList) return;

    this.menuElement.querySelectorAll("li").forEach((li) => {
      const inVisibleList = li.parentElement === visibleList;
      const hostsVisibleList = li.contains(visibleList);

      if (inVisibleList || hostsVisibleList) {
        this.setInert(li, false);
        // A host item's own control belongs to the previous (off-screen) level
        Array.from(li.children).forEach((child) => {
          if (child.tagName !== "UL")
            this.setInert(child, hostsVisibleList && !inVisibleList);
        });
      } else {
        this.setInert(li, true);
      }
    });

    this.menuElement.querySelectorAll("a").forEach((link) => {
      if (this.isSubmenuTrigger(link)) {
        const submenu = link.parentElement.querySelector(":scope > ul");
        link.setAttribute(
          "aria-expanded",
          String(submenu.classList.contains(ACTIVE_LIST_CLASS)),
        );
      }
    });
  }

  /**
   * Re-sync levels once the slide transition has finished, so content
   * doesn't vanish mid-animation. Everything stays reachable until then.
   * @param {Function} [afterSync] - Runs after the levels are synced (e.g. to move focus)
   * @private
   */
  scheduleSync(afterSync) {
    clearTimeout(this.syncTimer);
    this.menuElement
      .querySelectorAll("li[inert], li > [inert]")
      .forEach((el) => this.setInert(el, false));

    this.syncTimer = setTimeout(() => {
      this.syncLevels();
      if (afterSync) afterSync();
    }, TRANSITION_MS);
  }

  /**
   * Move focus for submenu navigation and schedule the level sync
   * Runs before SlideMenu's own handlers so isAnimating is still accurate
   * @param {MouseEvent} e - Click event
   * @private
   */
  handleControlClick(e) {
    const control = e.target.closest("a");
    if (!control || !this.slideMenu || this.slideMenu.isAnimating) return;

    if (control.classList.contains("slide-menu__backlink")) {
      if (this.slideMenu.level === 0) return;
      const trigger =
        this.getVisibleList().parentElement.querySelector(":scope > a");
      this.scheduleSync(() => trigger && trigger.focus());
    } else if (this.isSubmenuTrigger(control)) {
      control.setAttribute("aria-expanded", "true");
      this.scheduleSync(() => {
        const backControl = this.getVisibleList().querySelector(
          ".slide-menu__backlink",
        );
        if (backControl) backControl.focus();
      });
    }
  }

  /**
   * Make the menu reachable immediately when it starts opening
   * @private
   */
  handleMenuOpen() {
    clearTimeout(this.menuInertTimer);
    this.setInert(this.menuElement, false);
    this.scheduleSync();
  }

  /**
   * Remove the menu from the tab order and accessibility tree after it slides out
   * @private
   */
  handleMenuClose() {
    clearTimeout(this.menuInertTimer);
    this.menuInertTimer = setTimeout(() => {
      if (!this.slideMenu.isOpen) this.setInert(this.menuElement, true);
    }, TRANSITION_MS);
  }

  /**
   * Initialize the SlideMenu instance
   * @private
   */
  initSlideMenu() {
    this.slideMenu = new SlideMenu(this.menuElement, {
      position: "left",
      submenuLinkAfter: " ",
      backLinkBefore: " ",
    });
  }

  /**
   * Initialize scroll reset on navigation back buttons
   * Ensures user always sees top of submenu when navigating
   * @private
   */
  initScrollReset() {
    const backButtons = this.header.querySelectorAll(
      ".slide-menu__backlink, .global-mobile-nav__audience-link",
    );

    backButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (this.menuElement) {
          this.menuElement.scrollTop = 0;
        }
      });
    });
  }

  /**
   * Initialize toggle button click handler
   * Emits analytics events for open/close actions
   * @private
   */
  initToggleButton() {
    if (!this.menuToggle) return;

    this.menuToggle.setAttribute("aria-expanded", "false");

    this.menuToggle.addEventListener("click", () => {
      const willOpen = !this.menuToggle.classList.contains(
        "uq-header__toggle-menu-button--is-open",
      );

      // Notify coordinator to close other exclusive toggles before opening
      if (willOpen && this.onOpening) {
        this.onOpening("mobileMenu");
      }

      // Emit analytics event
      try {
        this.header.dispatchEvent(
          new CustomEvent("uqds:header:mobile-menu-toggle", {
            bubbles: true,
            detail: {
              action: willOpen ? "open" : "close",
              trigger: this.menuToggle,
              menu: this.menuElement,
              label: this.menuToggle.textContent.trim(),
            },
          }),
        );
      } catch (e) {
        // Fail gracefully if event dispatch fails
        // eslint-disable-next-line no-console
        if (console && console.warn) {
          // eslint-disable-next-line no-console
          console.warn("Failed to emit mobile-menu-toggle event:", e);
        }
      }

      // Toggle menu button icon state
      this.menuToggle.classList.toggle(
        "uq-header__toggle-menu-button--is-open",
      );

      this.menuToggle.setAttribute("aria-expanded", String(willOpen));

      // Toggle scroll lock
      if (willOpen) {
        document.body.classList.add("no-scroll");
      } else {
        document.body.classList.remove("no-scroll");
      }
    });
  }

  /**
   * Close the mobile menu
   * @param {boolean} immediately - If true, close without animation
   */
  close(immediately = false) {
    if (this.slideMenu) {
      this.slideMenu.close(immediately);
    }

    // Remove scroll lock when closing
    document.body.classList.remove("no-scroll");

    // Update toggle button state
    if (this.menuToggle) {
      this.menuToggle.classList.remove(
        "uq-header__toggle-menu-button--is-open",
      );
      this.menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  /**
   * Close the mobile menu and return focus to its toggle
   * Used for keyboard dismissal (Escape)
   */
  closeAndRestoreFocus() {
    this.close();
    if (this.menuToggle) {
      this.menuToggle.focus();
    }
  }

  /**
   * Check if the mobile menu is currently open
   * @returns {boolean} True if menu is open
   */
  isOpen() {
    return Boolean(this.slideMenu && this.slideMenu.isOpen);
  }

  /**
   * Enhance back buttons with data-gtm-path attributes for analytics
   * Called after SlideMenu initialization to add hierarchy context to dynamically generated back links
   * @private
   */
  enhanceBackButtons() {
    if (!this.menuElement) return;

    const backButtons = this.menuElement.querySelectorAll(
      ".slide-menu__backlink",
    );
    backButtons.forEach((backBtn) => {
      try {
        const path = this.buildPathFromDom(backBtn);
        if (path) {
          backBtn.setAttribute("data-gtm-path", path);
        }
      } catch (e) {
        // Fail gracefully if path building fails
        // eslint-disable-next-line no-console
        if (console && console.warn) {
          // eslint-disable-next-line no-console
          console.warn("Failed to enhance back button:", e);
        }
      }
    });
  }

  /**
   * Build hierarchical path from DOM structure for back button
   * Traverses up the menu tree to construct parent hierarchy
   * @param {HTMLElement} backBtn - The back button element
   * @returns {string} Hierarchical path (e.g., "Study > Study options")
   * @private
   */
  buildPathFromDom(backBtn) {
    const pathParts = [];
    let currentList = backBtn.closest(".uq-header__nav-mobile-list");

    while (currentList) {
      // Find parent item's link to get the label
      const parentItem = currentList.closest(".uq-header__nav-mobile-item");
      if (parentItem) {
        const parentLink = parentItem.querySelector(
          ".uq-header__nav-mobile-link, .uq-header__nav-mobile-audience-link",
        );
        if (parentLink) {
          pathParts.unshift(parentLink.textContent.trim());
        }
      }

      // Move up to next level
      currentList = currentList.parentElement?.closest(
        ".uq-header__nav-mobile-list",
      );
    }

    return pathParts.join(" > ");
  }
}
