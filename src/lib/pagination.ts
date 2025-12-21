export function mapToPaginatedResult<T>(
  data: BackendPaginatedResponse<T>,
  page: number,
) {
  const pageSize = data.results.length;

  return {
    data: data.results,
    totalCount: data.count,
    pageSize,
    currentPage: page,
    totalPages: pageSize === 0 ? 0 : Math.ceil(data.count / pageSize),
  };
}
