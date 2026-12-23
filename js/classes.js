
export class Book {

    constructor(id, title, author, genre, pages, cover, description) {

        this.id = id;
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.pages = pages;
        this.cover = cover;
        this.description = description;
    }

    getInfo() {

        return `${this.title} by ${this.author}`;
    }
}


export class LibraryBook extends Book {

    constructor(book, pagesRead = 0, rating = 0) {

        super(
            book.id,
            book.title,
            book.author,
            book.genre,
            book.pages,
            book.cover,
            book.description
        );

        this.pagesRead = pagesRead;
        this.rating = rating;
    }

    getProgress() {

        if (this.pages <= 0) {
            return 0;
        }

        return Math.round((this.pagesRead / this.pages) * 100);
    }

    updatePagesRead(pages) {

        if (pages < 0 || pages > this.pages) {
            throw new Error("Invalid number of pages.");
        }

        this.pagesRead = pages;

        return this.getProgress();
    }
}



export function createRatingManager() {

    let totalRatings = 0;

    function addRating() {
        totalRatings++;
        return totalRatings;
    }

    function getTotalRatings() {
        return totalRatings;
    }

    return {
        addRating,
        getTotalRatings
    };
}
