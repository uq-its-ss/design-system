import classNames from "classnames";

const placeholder = (label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="48"><rect width="160" height="48" fill="#e5e5e5"/><text x="80" y="29" font-size="14" text-anchor="middle" fill="#333" font-family="sans-serif">${label}</text></svg>`,
  )}`;

export default {
  title: "Components/Member logos",
  argTypes: {
    isGrey: {
      name: "grey background",
      control: "boolean",
    },
    title: {
      control: "text",
      table: { category: "Content" },
    },
    count: {
      control: { type: "number", min: 1, max: 12 },
      table: { category: "Content" },
    },
  },
  args: {
    isGrey: false,
    title: "Our members",
    count: 5,
  },
  render: ({ isGrey, title, count }) => `
    <div class="${classNames("uq-member-logos", isGrey && "uq-member-logos--grey")}">
      <div class="uq-member-logos__inner">
        ${title ? `<h2 class="uq-member-logos__title">${title}</h2>` : ""}
        <ul class="uq-member-logos__list">
          ${Array.from(
            { length: count },
            (_, i) => `
          <li class="uq-member-logos__item">
            <a href="#" class="uq-member-logos__link">
              <img class="uq-member-logos__logo" src="${placeholder(`Member ${i + 1}`)}" alt="Member ${i + 1}" />
            </a>
          </li>`,
          ).join("")}
        </ul>
      </div>
    </div>
  `,
};

export const MemberLogos = {};

export const MemberLogosGrey = {
  args: { isGrey: true },
};
