const STORAGE_KEY = "myBookLibrary";



export function getLibrary() {

    try {

        const savedBooks = localStorage.getItem(STORAGE_KEY);

        if (!savedBooks) {
            return [];
        }

        const books = JSON.parse(savedBooks);

        if (!Array.isArray(books)) {
            return [];
        }

        return books;

    } catch (error) {

        console.error("Could not read library:", error);

        return [];
    }
}



export function saveLibrary(books) {

    try {

        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));

        return true;

    } catch (error) {

        console.error("Could not save library:", error);

        return false;
    }
}



export function addToLibrary(book) {

    const library = getLibrary();

    const existingBook = library.find(item => item.id === book.id);

    if (existingBook) {
        return false;
    }

    const newBook = {
        ...book,
        pagesRead: 0,
        rating: 0,
        isRead: false
    };

    library.push(newBook);

    return saveLibrary(library);
}


export function removeFromLibrary(bookId) {

    const library = getLibrary();

    const updatedLibrary = library.filter(book => book.id !== bookId);

    return saveLibrary(updatedLibrary);
}



export function updateReading(bookId, pagesRead) {

    const library = getLibrary();

    const book = library.find(item => item.id === bookId);

    if (!book) {
        return false;
    }

    if (
        !Number.isInteger(pagesRead) ||
        pagesRead < 0 ||
        pagesRead > book.pages
    ) {
        return false;
    }

    book.pagesRead = pagesRead;
    book.isRead = pagesRead === book.pages;

    return saveLibrary(library);
}



export function rateBook(bookId, rating) {

    const library = getLibrary();

    const book = library.find(item => item.id === bookId);

    if (!book) {
        return false;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return false;
    }

    book.rating = rating;

    return saveLibrary(library);
}



export function calculateProgress() {

    const library = getLibrary();

    const totalPages = library.reduce((sum, book) => {
        return sum + book.pages;
    }, 0);

    const pagesRead = library.reduce((sum, book) => {
        return sum + book.pagesRead;
    }, 0);

    if (totalPages === 0) {
        return 0;
    }

    return Math.round((pagesRead / totalPages) * 100);
}
