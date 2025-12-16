/**
 * Pagination Helper
 * Utility functions for handling pagination in controllers
 */

/**
 * Parse pagination parameters from query string
 * @param {Object} query - Request query object
 * @param {Object} options - Options object
 * @param {Number} options.defaultPage - Default page number (default: 1)
 * @param {Number} options.defaultLimit - Default items per page (default: 10)
 * @param {Number} options.maxLimit - Maximum items per page (default: 100)
 * @returns {Object} - { page, limit, offset }
 */
const parsePaginationParams = (query, options = {}) => {
  const {
    defaultPage = 1,
    defaultLimit = 10,
    maxLimit = 100
  } = options;

  // Parse page number
  let page = parseInt(query.page) || defaultPage;
  if (page < 1) page = defaultPage;

  // Parse limit (items per page)
  let limit = parseInt(query.limit) || defaultLimit;
  if (limit < 1) limit = defaultLimit;
  if (limit > maxLimit) limit = maxLimit;

  // Calculate offset
  const offset = (page - 1) * limit;

  return {
    page,
    limit,
    offset
  };
};

/**
 * Format pagination response
 * @param {Object} data - Response data
 * @param {Number} page - Current page number
 * @param {Number} limit - Items per page
 * @param {Number} total - Total number of items
 * @returns {Object} - Formatted pagination response
 */
const formatPaginationResponse = (data, page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    data,
    pagination: {
      currentPage: page,
      itemsPerPage: limit,
      totalItems: total,
      totalPages,
      hasNextPage,
      hasPrevPage,
      nextPage: hasNextPage ? page + 1 : null,
      prevPage: hasPrevPage ? page - 1 : null
    }
  };
};

/**
 * Get pagination metadata for response
 * @param {Number} page - Current page number
 * @param {Number} limit - Items per page
 * @param {Number} total - Total number of items
 * @returns {Object} - Pagination metadata
 */
const getPaginationMeta = (page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    currentPage: page,
    itemsPerPage: limit,
    totalItems: total,
    totalPages,
    hasNextPage,
    hasPrevPage,
    nextPage: hasNextPage ? page + 1 : null,
    prevPage: hasPrevPage ? page - 1 : null
  };
};

module.exports = {
  parsePaginationParams,
  formatPaginationResponse,
  getPaginationMeta
};

