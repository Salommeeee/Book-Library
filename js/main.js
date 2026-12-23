
import { loadBooks } from "./data.js";

import {
    displayBooks,
    displayLibrary,
    displayDashboard
} from "./ui.js";

import { filterBooks } from "./search.js";

import {
    Book,
    LibraryBook,
    createRatingManager
} from "./classes.js";

import {
    getLibrary,
    addToLibrary,
    removeFromLibrary,
    updateReading,
    rateBook
} from "./library.js";


let allBooks = [];

const ratingManager = createRatingManager();



function renderFilteredBooks() {

    const searchText = document.getElementById("searchInput").value;

    const selectedGenre = document.getElementById("genreFilter").value;

    const filteredBooks = filterBooks(
        allBooks,
        searchText,
        selectedGenre
    );

    displayBooks(filteredBooks);

    $("#bookContainer").hide().fadeIn(400);
}



function refreshLibrary() {

    displayLibrary();

    displayDashboard();

    $("#readingProgress")
        .stop(true, true)
        .animate({ opacity: 0.5 }, 150)
        .animate({ opacity: 1 }, 150);
}



function setupCatalogEvents() {

    const container = document.getElementById("bookContainer");

    container.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action='add']");

        if (!button) {
            return;
        }

        const bookId = button.dataset.id;

        const selectedBook = allBooks.find(book => {
            return String(book.id) === bookId;
        });

        if (!selectedBook) {
            alert("Book not found.");
            return;
        }

        const added = addToLibrary(selectedBook);

        if (added) {

            alert("Book added to your library!");

            refreshLibrary();

        } else {

            alert("This book is already in your library.");
        }
    });
}



function setupLibraryEvents() {

    const container = document.getElementById("myLibraryContainer");

    container.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const action = button.dataset.action;

        const bookId = button.dataset.id;

        const library = getLibrary();

        const book = library.find(item => {
            return String(item.id) === bookId;
        });

        if (!book) {
            alert("Book not found.");
            return;
        }


        if (action === "remove") {

            const confirmed = confirm(
                "Do you want to remove this book?"
            );

            if (!confirmed) {
                return;
            }

            removeFromLibrary(book.id);

            refreshLibrary();
        }



        if (action === "update") {

            const input = container.querySelector(
                `.pages-input[data-id="${bookId}"]`
            );

            const pagesRead = Number(input.value);

            if (
                input.value.trim() === "" ||
                !Number.isInteger(pagesRead) ||
                pagesRead < 0 ||
                pagesRead > book.pages
            ) {

                alert(`Enter a number from 0 to ${book.pages}.`);

                return;
            }

            try {

                const libraryBook = new LibraryBook(
                    book,
                    book.pagesRead,
                    book.rating
                );

                libraryBook.updatePagesRead(pagesRead);

                const updated = updateReading(book.id, pagesRead);

                if (updated) {

                    alert("Reading progress saved!");

                    refreshLibrary();

                } else {

                    alert("Could not save reading progress.");
                }

            } catch (error) {

                alert(error.message);
            }
        }



        if (action === "rate") {

            const select = container.querySelector(
                `.rating-select[data-id="${bookId}"]`
            );

            const rating = Number(select.value);

            if (!select.value || rating < 1 || rating > 5) {

                alert("Please choose a rating from 1 to 5.");

                return;
            }

            const saved = rateBook(book.id, rating);

            if (saved) {

                ratingManager.addRating();

                alert(
                    "Rating saved! Ratings given this session: " +
                    ratingManager.getTotalRatings()
                );

                refreshLibrary();

            } else {

                alert("Could not save rating.");
            }
        }

    });
}



function setupBookForm() {

    const form = document.getElementById("bookForm");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = document.getElementById("newTitle").value.trim();

        const author = document.getElementById("newAuthor").value.trim();

        const pagesValue = document.getElementById("newPages").value;

        const pages = Number(pagesValue);

        if (
            title === "" ||
            author === "" ||
            pagesValue.trim() === "" ||
            !Number.isInteger(pages) ||
            pages <= 0
        ) {

            alert("Please enter a valid title, author and page number.");

            return;
        }

        const newBook = new Book(
            "personal-" + Date.now(),
            title,
            author,
            "Personal",
            pages,
            "",
            "Your personal book."
        );

        const added = addToLibrary(newBook);

        if (added) {

            alert("Your book has been added!");

            form.reset();

            $("#bookForm").slideUp(300);

            refreshLibrary();

        } else {

            alert("Could not add this book.");
        }
    });
}



function setupSearch() {

    const searchInput = document.getElementById("searchInput");

    const genreFilter = document.getElementById("genreFilter");

    searchInput.addEventListener("input", renderFilteredBooks);


    $("#genreFilter").on("change", renderFilteredBooks);
}


function setupJQuery() {


    if ($.fn.select2) {

        $("#genreFilter").select2({
            width: "resolve"
        });
    }



    $("#toggleLibraryForm").on("click", function() {

        $("#bookForm").slideToggle(300);
    });



    $("#toggleStats").on("click", function() {

        $("#extraStats").slideToggle(300);
    });
}



async function startApp() {

    try {

        allBooks = await loadBooks();

        displayBooks(allBooks);

        refreshLibrary();

        setupSearch();

        setupCatalogEvents();

        setupLibraryEvents();

        setupBookForm();

        setupJQuery();

        console.log("Book Library is working!");

        console.log("Loaded books:", allBooks.length);

    } catch (error) {

        document.getElementById("catalogMessage").textContent =
            "Books could not be loaded. Please run the project with Live Server.";

        console.error("Application error:", error);
    }
}


startApp();
