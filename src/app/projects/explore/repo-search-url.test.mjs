//
// Copyright (c) Microsoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

import assert from 'node:assert/strict';
import test from 'node:test';
import { repoSearchUrl } from './repo-search-url.mjs';

const cases = [
  ['C# filter', '', ['C#']],
  ['C++ filter', '', ['C++']],
  ['mixed search and filters', 'AI & قطر #?', ['C#', 'TypeScript', 'C++']],
  ['empty filters', 'a+b', []],
  ['plain filter', 'foo', ['Python']],
];

for (const [name, query, filters] of cases) {
  test(name, () => {
    const url = new URL(repoSearchUrl(query, filters), 'https://example.invalid');
    assert.equal(url.pathname, '/api/repos');
    assert.equal(url.hash, '');
    assert.equal(url.searchParams.get('q'), query);
    assert.equal(url.searchParams.get('languages'), filters.join(','));
  });
}
