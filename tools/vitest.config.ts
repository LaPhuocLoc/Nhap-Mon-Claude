import { defineConfig } from 'vitest/config';

// Tool tests run in Node (the default). Widget tests under site/widgets/test
// need a DOM and opt into jsdom per file with the first line:
//   // @vitest-environment jsdom
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts', '../site/widgets/test/**/*.test.ts'],
    environment: 'node',
  },
});
