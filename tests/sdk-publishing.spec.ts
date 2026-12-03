import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const read = (file: string) => fs.readFileSync(path.resolve(process.cwd(), file), 'utf8');

describe('SDK publishing metadata', () => {
  it('keeps the root composer.json in sync with the PHP SDK', () => {
    const root = JSON.parse(read('composer.json'));
    const sdk = JSON.parse(read('sdk/php/composer.json'));
    expect(root.name).toBe(sdk.name);
    expect(root.require).toEqual(sdk.require);
    expect(root.autoload['psr-4']['FatturaFacile\\Sdk\\']).toBe('sdk/php/src/');
  });

  it('declares a Go module path matching the SDK subfolder', () => {
    expect(read('sdk/go/go.mod')).toContain('module github.com/FatturaFacile/openapi-sdk/sdk/go\n');
  });
});
