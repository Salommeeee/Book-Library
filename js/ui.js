
import {
    getLibrary,
    addToLibrary,
    removeFromLibrary,
    updateReading,
    rateBook,
    calculateProgress
} from "./library.js";



function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];
    });
}



export function displayBooks(books) {

    const container = document.getElementById("bookContainer");
    const message = document.getElementById("catalogMessage");

    container.innerHTML = "";

    if (books.length === 0) {

        message.textContent = "No books found.";

        return;
    }

    message.textContent = `Showing ${books.length} books`;

    books.forEach(book => {

        const card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `
            <img
                src="${escapeHTML(book.cover)}"
                alt="${escapeHTML(book.title)}"
                onerror="this.style.display='none'"
            >

            <h3>${escapeHTML(book.title)}</h3>

            <p><strong>Author:</strong> ${escapeHTML(book.author)}</p>

            <p><strong>Genre:</strong> ${escapeHTML(book.genre)}</p>

            <p><strong>Pages:</strong> ${book.pages}</p>

            <p>${escapeHTML(book.description)}</p>

            <button
                type="button"
                data-action="add"
                data-id="${escapeHTML(book.id)}"
            >
                Add to My Library
            </button>
        `;

        container.appendChild(card);
    });
}


export function displayLibrary() {

    const container = document.getElementById("myLibraryContainer");

    const emptyMessage = document.getElementById("emptyLibraryMessage");

    const library = getLibrary();

    container.innerHTML = "";

    emptyMessage.classList.toggle("hidden", library.length > 0);

    library.forEach(book => {

        const progress = book.pages > 0
            ? Math.round((book.pagesRead / book.pages) * 100)
            : 0;

        const card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `

            <h3>${escapeHTML(book.title)}</h3>

            <p><strong>Author:</strong> ${escapeHTML(book.author)}</p>

            <p><strong>Pages:</strong> ${book.pages}</p>

            <p><strong>Pages read:</strong> ${book.pagesRead}</p>

            <p><strong>Progress:</strong> ${progress}%</p>

            <label>Update pages read:</label>

            <input
                type="number"
                class="pages-input"
                min="0"
                max="${book.pages}"
                value="${book.pagesRead}"
                data-id="${escapeHTML(book.id)}"
            >

            <button
                type="button"
                data-action="update"
                data-id="${escapeHTML(book.id)}"
            >
                Save Progress
            </button>

            <p><strong>Rating:</strong> ${book.rating || "Not rated"}</p>

            <select
                class="rating-select"
                data-id="${escapeHTML(book.id)}"
            >
                <option value="">Choose rating</option>
                <option value="1">1 star</option>
                <option value="2">2 stars</option>
                <option value="3">3 stars</option>
                <option value="4">4 stars</option>
                <option value="5">5 stars</option>
            </select>

            <button
                type="button"
                data-action="rate"
                data-id="${escapeHTML(book.id)}"
            >
                Save Rating
            </button>

            <button
                type="button"
                data-action="remove"
                data-id="${escapeHTML(book.id)}"
            >
                Remove Book
            </button>
        `;

        container.appendChild(card);
    });
}



export function displayDashboard() {

    const library = getLibrary();

    const totalBooks = library.length;

    const completedBooks = library.filter(book => {
        return book.pagesRead === book.pages && book.pages > 0;
    }).length;

    const readingBooks = library.filter(book => {
        return book.pagesRead > 0 && book.pagesRead < book.pages;
    }).length;

    const pagesRead = library.reduce((sum, book) => {
        return sum + book.pagesRead;
    }, 0);

    const ratedBooks = library.filter(book => book.rating > 0);

    const averageRating = ratedBooks.length > 0
        ? (
            ratedBooks.reduce((sum, book) => sum + book.rating, 0)
            / ratedBooks.length
        ).toFixed(1)
        : "0";

    const titles = library.map(book => book.title);

    document.getElementById("totalBooks").textContent = totalBooks;

    document.getElementById("completedBooks").textContent = completedBooks;

    document.getElementById("readingBooks").textContent = readingBooks;

    document.getElementById("readingProgress").textContent =
        calculateProgress() + "%";

    document.getElementById("pagesRead").textContent =
        `Pages read: ${pagesRead}`;

    document.getElementById("averageRating").textContent =
        `Average rating: ${averageRating}`;

    document.getElementById("libraryTitles").textContent =
        "My books: " + (titles.length > 0 ? titles.join(", ") : "none");
}
