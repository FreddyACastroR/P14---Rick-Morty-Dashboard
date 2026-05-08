const URL_API = 'https://rickandmortyapi.com/api';

export async function getCharacters(page = 1, filters = {}) {
    let url = `${URL_API}/character?page=${page}`;

    if (filters.name) url += `&name=${encodeURIComponent(filters.name)}`;

    if (filters.status && filters.status !== 'all') url += `&status=${filters.status}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            return { error: data.error || `HTTP ${response.status}` };
        }

        return data;
    } catch (error) {
        return { error: error.message || 'Error de Conexion' };
    }
}
