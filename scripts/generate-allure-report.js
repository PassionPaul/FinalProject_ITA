import { access } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const allureCommandLine = require('allure-commandline');

export default async function generateAllureReport() {
  try {
    await access('allure-results');
  } catch {
    console.warn(
      'Allure results were not found; the report was not generated.'
    );
    return;
  }

  await new Promise((resolve, reject) => {
    const allureGenerationProcess = allureCommandLine([
      'generate',
      'allure-results',
      '--clean',
      '-o',
      'allure-report'
    ]);

    allureGenerationProcess.on('exit', (exitCode) => {
      if (exitCode === 0) {
        resolve();
        return;
      }

      reject(new Error(`Allure report exited with code ${exitCode}`));
    });
    allureGenerationProcess.on('error', reject);
  });
}
