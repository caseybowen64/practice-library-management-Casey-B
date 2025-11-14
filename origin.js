/*

Scenario:
You are tasked with designing a library management system. The library
lends out various types of items such as books, DVDs, and magazines. While
all items share some common properties (e.g., title, id, isAvailable), each
type has unique properties and behaviors. 

For example:
● Books have an author and a genre.
● DVDs have a director and duration.
● Magazines have an issueNumber and publisher.

*/

/*
Tasks
1. Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).

2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.

3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.

Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class.
*/

/*
My Pseudo Code
1. Base class - is available, ID, title = constructors, checkout, return, renew = methods

2. Extending classes for book, dvd, magazine (class dvd extends LibraryItem)
Book - author, genre, isHardCover = constructors | unique methods = makeLargePrint
DVD - director, duration | unique methods = createSubTitles
Magazene - publisher, year published | no unique methods?

3. instantiate and call those methods on the instantiated objects

*/

//To test, please uncomment the test cases listed below the base and extended classes.


//Base Class

class LibraryItem {
    constructor (title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkout(checkoutLength){
        console.log(`You have checked out ${this.title}. Please return the item in ${this.daysRemaining} days.`);
        this.isAvailable = false;
        return this.isAvailable;

    }

    return(){
        console.log(`Thank you for returning ${this.title}.`);
        this.isAvailable = true;
        return this.isAvailable;
    }

    renew(renewLength){;
        console.log(`Thank you for renewing ${this.title}. You now have ${renewLength} days to return your item.`);
        this.isAvailable = false;
        return this.isAvailable;
    }
}

//Testing the base class
// let book = new LibraryItem("Example Title", 45, false);
// console.log(book);
// book.checkout();
// console.log(book);
// book.return();
// console.log(book);
// book.renew();
// console.log(book);

//Making the extended classes

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre, isHardCover = false) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
        this.isHardCover = isHardCover;
    }

    chooseHardCover(yesOrNo) {
        if (yesOrNo = "Yes") {
            this.isHardCover = true;
        }
        else {
            this.isHardCover = false;
        }
        return this.isHardCover;
    }
}

//testing books
// let book1 = new Book ("Title", 45, true, "Author", "Mystery", false);
// console.log(book1);
// book1.chooseHardCover("Yes");
// console.log(book1);


class DVD extends LibraryItem {
    constructor(title, id, isAvailable, duration, director, hasSubtitles = false) {
        super(title, id, isAvailable);
        this.duration = duration;
        this.director = director;
        this.hasSubtitles = hasSubtitles;
    }

    chooseSubtitles(yesOrNo) {
        if (yesOrNo = "Yes") {
            this.hasSubtitles = true;
        }
        else {
            this.hasSubtitles = false;
        }
        return this.hasSubtitles;
    }
}

//testing dvds
// let dvd1 = new DVD ("Title", 45, true, 160, "director");
// console.log(dvd1);
// dvd1.chooseSubtitles("Yes");
// console.log(dvd1);
// dvd1.checkout(45);
// console.log(dvd1);

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, year, publisher) {
        super(title, id, isAvailable);
        this.year = year;
        this.publisher = publisher;
    }
}

//testing Magazine
// let magazine1 = new Magazine("title", 66, true, 1060, "publisher");
// console.log(magazine1);
// magazine1.checkout(33);
// console.log(magazine1);
// magazine1.renew(22);
// console.log(magazine1);
