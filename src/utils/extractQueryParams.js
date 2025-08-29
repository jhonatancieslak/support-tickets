export function extractQueryParams(query = "") {
  if (!query) return {};

  return query
    .split("&")
    .reduce((queryParams, param) => {
      const [key, value = ""] = param.split("=");
      queryParams[decodeURIComponent(key)] = decodeURIComponent(value);
      return queryParams;
    }, {});
}
