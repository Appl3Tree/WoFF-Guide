import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

export const sourceRoot = new URL('../src/', import.meta.url);

export async function loadGuide(entries) {
  const { outputFiles } = await build({
    stdin: {
      contents: entries.map((entry) => `export * from './${entry}.ts';`).join('\n'),
      resolveDir: fileURLToPath(sourceRoot),
      loader: 'ts',
    },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'esm',
    logLevel: 'silent',
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`
  );
}

export function audit(name) {
  const errors = [];
  function check(condition, message) {
    if (!condition) errors.push(message);
  }
  function equal(actual, expected, message) {
    check(
      JSON.stringify(actual) === JSON.stringify(expected),
      `${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`,
    );
  }
  function finish(summary) {
    if (errors.length) {
      console.error(
        `${name} failed (${errors.length}):\n${errors.map((error) => `- ${error}`).join('\n')}`,
      );
      process.exitCode = 1;
    } else {
      console.log(`${name} passed: ${summary}`);
    }
  }
  return { check, equal, finish };
}
