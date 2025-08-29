export function update({ request, response, database }) {
    response.end(request.params)
}