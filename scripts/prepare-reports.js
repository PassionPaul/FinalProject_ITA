import { rm } from 'node:fs/promises';

export default async function prepareReports() {
  await Promise.all([
    rm('allure-results', { recursive: true, force: true }),
    rm('allure-report', { recursive: true, force: true })
  ]);
}
