
export function filterBooks(books, searchText, selectedGenre) {

    const search = searchText.toLowerCase().trim();

    const filteredBooks = books.filter(book => {

        const matchesTitle = book.title
            .toLowerCase()
            .includes(search);

        const matchesAuthor = book.author
            .toLowerCase()
            .includes(search);

        const matchesGenre =
            selectedGenre === "all" ||
            book.genre === selectedGenre;

        return (matchesTitle || matchesAuthor) && matchesGenre;
    });

    return filteredBooks;
}
