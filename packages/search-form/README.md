# `@uqds/search-form`

> Search form component

## Usage

### Installation

With Yarn:

```shell
yarn add @uqds/search-form
```

With NPM:

```shell
npm i @uqds/search-form
```

### JavaScript

Initialise each search form to enable its clear button:

```js
import { SearchForm } from "@uqds/search-form";

document.querySelectorAll(".uq-search-form").forEach((form) => {
  new SearchForm(form);
});
```

---

## Dependency graph

```shell
@uqds/search-form
├─ @uqds/core
└─ @uqds/form
   └─ @uqds/core
```
