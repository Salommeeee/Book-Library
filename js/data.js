
export async function loadBooks() {

    try {

        const response = await fetch("data/books.json");

        if (!response.ok) {
            throw new Error("Could not load books.");
        }

        const books = await response.json();

        if (!Array.isArray(books)) {
            throw new Error("Book data is not valid.");
        }

        return books;

    } catch (error) {

        console.error("Error loading books:", error);

        throw error;
    }
}
