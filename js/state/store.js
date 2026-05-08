const STORAGE_KEY = 'rick_morty_favorites';

export const store = {
    state: {
        characters: [],
        favorites: JSON.parse(localStorage.getItem(STORAGE_KEY)) || [],
        currentPage: 1,
        totalPages: 1,
        filters: {
            name: '',
            status: 'all'
        }
    },

    toggleFavorite(character) {
        const index = this.state.favorites.findIndex(f => f.id === character.id);

        if (index === -1) {
            this.state.favorites.push({
                id: character.id,
                name: character.name,
                image: character.image
            });
        } else {
            this.state.favorites.splice(index, 1);
        }

        this.saveFavorites();
        return index === -1;
    },

    saveFavorites() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.favorites));
    },

    isFavorite(id) {
        return this.state.favorites.some(f => f.id === id);
    }
};
