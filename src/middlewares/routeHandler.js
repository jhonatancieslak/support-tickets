import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";
import { extractQueryParams } from "../utils/extractQueryParams.js";

const database = new Database();

export function routeHandler(request, response) {
  const route = routes.find((route) => {
    return route.method === request.method && route.path.test(request.url);
  });

  if (route) {
    const routeParams = request.url.match(route.path);

    // Pega query string (já sem ?)
    const query = routeParams?.groups?.query || "";
    const queryParams = extractQueryParams(query);

    console.log(queryParams); // só loga se tiver query

    // Passa queryParams para o controller
    return route.controller({ request, response, database, query: queryParams });
  }

  return response.writeHead(404).end();
}
