//
// Copyright (c) Microsoft.
// Licensed under the MIT license. See LICENSE file in the project root for full license information.
//

/**
 * @param {string} query
 * @param {string[]} filters
 */
export function repoSearchUrl(query, filters) {
  return `/api/repos?q=${encodeURIComponent(query)}&languages=${encodeURIComponent(filters.join(','))}`;
}
