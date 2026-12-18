import classNames from "classnames";

import universitiesaustraliaLogo from "@uqds/member-logos/src/images/universities-australia-logo.svg";
import go8Logo from "@uqds/member-logos/src/images/go8-logo.svg";
import u21Logo from "@uqds/member-logos/src/images/u21-logo.svg";
import wunLogo from "@uqds/member-logos/src/images/wun-logo.svg";
import apruLogo from "@uqds/member-logos/src/images/apru-logo.svg";

export default {
  title: "Components/Member logos",
  argTypes: {
    title: {
      control: "text",
      table: { category: "Content" },
    },
  },
  args: {
    title: "Member of",
  },
  render: ({ title }) => `
    <div class="${classNames("uq-member-logos")}">
      <div class="uq-member-logos__inner">
        ${title ? `<h3 class="uq-member-logos__title">${title}</h3>` : ""}
        <ul class="uq-member-logos__list">
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${universitiesaustraliaLogo}" alt="Universities Australia" />
            </a>
          </li>
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${go8Logo}" alt="Group of Eight" />
            </a>
          </li>
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${u21Logo}" alt="Universitas 21" />
            </a>
          </li>
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${wunLogo}" alt="Worldwide Universities Network" />
            </a>
          </li>
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${apruLogo}" alt="APRU" />
            </a>
          </li>
        </ul>
      </div>
    </div>
  `,
};

export const MemberLogos = {};
