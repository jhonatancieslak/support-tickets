export function index({ request, response, database, query }) {
  const tickets = database.select("tickets");

  // Filtra se existir query.status
  const filteredTickets = query?.status
    ? tickets.filter(ticket => ticket.status === query.status)
    : tickets;

  console.log(query?.status); // agora mostra 'open' ou 'closed' se existir

  response.writeHead(200, { "Content-Type": "application/json" });
  return response.end(JSON.stringify(filteredTickets));
}
