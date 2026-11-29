import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

// Note: typescript-eslint does not support TypeScript 7 yet. Until it does, run lint with
// TypeScript 6 available (e.g. `npm i --no-save typescript@6 && npm run lint`).
const config = [
  ...coreWebVitals,
  ...typescript,
  // eslint-plugin-react cannot auto-detect the version under ESLint 10.
  { settings: { react: { version: "19.2" } } },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
];

export default config;
