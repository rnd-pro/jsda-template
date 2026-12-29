import controls from './controls.css.js';
import zigzag from './zigzag.css.js';

export default /*css*/ `
@view-transition {
  navigation: auto;
}

:root {
  color-scheme: light dark;
  accent-color: var(--clr-2);

  /* The dark theme swaps the two colors */
  --clr-light: #eee;
  --clr-dark: #212121;
  --clr-1: light-dark(var(--clr-light), var(--clr-dark));
  --clr-2: light-dark(var(--clr-dark), var(--clr-light));

  --gap-min: 2px;
  --gap-mid: 10px;
  --gap-max: 20px;

  --ui-size: 40px;
  --col-w: 960px;

  --calc-gap-aside: clamp(calc((100vw - var(--col-w)) / 2 - var(--gap-mid)), var(--gap-max), var(--gap-max));
  --calc-top-pan-height: calc(var(--ui-size) + var(--gap-mid) * 2);
}

* {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

a {
  color: inherit;
}

hr {
  ${zigzag}
  margin-block: var(--gap-max);
  border: none;
}

html, body {
  margin: 0;
  padding: 0;
  font-family: sans-serif;
  background-color: var(--clr-1);
  color: var(--clr-2);
}

::-webkit-scrollbar {
  width: var(--gap-mid);
  height: var(--gap-mid);
}

::-webkit-scrollbar-track, ::-webkit-scrollbar-corner {
  background-color: var(--clr-2);
}

::-webkit-scrollbar-thumb {
  background-color: var(--clr-1);
  border: var(--gap-min) solid var(--clr-2);
}

/* Firefox. In other browsers this property would turn off the styles above */
@supports not selector(::-webkit-scrollbar) {
  :root {
    scrollbar-color: var(--clr-1) var(--clr-2);
  }
}

body {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  opacity: 1;
  transition: opacity 1s;

  @starting-style {
    opacity: 0;
  }
}

main {
  flex-grow: 1;
}

article {
  display: block;
  margin: auto;
  max-width: var(--col-w);
  padding: var(--gap-max);
  overflow-wrap: break-word;

  blockquote {
    display: block;
    margin: 0;
    padding: var(--gap-max);
    border: var(--gap-min) solid currentColor;

    p {
      margin: 0;
    }
  }

  a {
    font-weight: bold;
  }

  img {
    max-width: 100%;
    height: auto;
  }

  img[src^="https://rnd-pro.com/idn/"] {
    width: 100%;
  }

  svg {
    width: 100%;
    height: auto;
    object-fit: contain;
    object-position: center center;

    path {
      vector-effect: non-scaling-stroke;
    }
  }

  ul {
    position: relative;
    list-style-type: none;
    padding: 0;
    margin-top: 20px;
    margin-bottom: 20px;

    li {
      position: relative;
      display: block;
      padding: 10px;
      padding-left: 30px;
      border-left: var(--gap-min) solid currentColor;
      margin-bottom: 0;

      &::before {
        position: absolute;
        left: 0;
        top: 50%;
        width: 10px;
        height: var(--gap-min);
        border-bottom: var(--gap-min) solid currentColor;
        content: "";
        color: currentColor;
        margin-right: var(--gap-mid);
      }
    }
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    margin-bottom: 20px;

    th, td {
      padding: var(--gap-mid);
      border: var(--gap-min) solid currentColor;
    }

    @media (max-width: 640px) {
      display: block;
      overflow-x: auto;
    }
  }
}

${controls}
`;
