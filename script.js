const myLibrary = [];

class Book{
    constructor(id,title,author,pages,readStatus){
        this.id=id;
        this.title=title;
        this.author=author;
        this.pages=pages;
        this.readStatus=(readStatus==0)?'Not Reading':'Reading';
    }
    changeStatusFxn(){
    this.readStatus = (this.readStatus == 'Not Reading') ? 'Reading':'Not Reading';
    };
}

function addBookToLibrary(title,author,pages,readStatus) {
    const id = crypto.randomUUID();
    let tempBook = new Book(id,title,author,pages,readStatus);
    myLibrary.push(tempBook);
    displayBooks();
}

const displaySection = document.querySelector('#display');

function displayBooks() {
    displaySection.innerHTML="";
    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.classList.add("book-card");

        card.dataset.id = book.id;

        card.innerHTML=`
                <div>${book.title}</div>
                <div>Author : ${book.author}</div>
                <div>${book.pages} pages</div>
                <div>${book.readStatus}</div>
                <div>
                    <button class="removeBook">Remove<br>Book</button>
                </div>
                <div>
                    <button class="changeStatus">Change<br>Status</button>
                </div>
        `;

        displaySection.appendChild(card);
    });
}

const openBtn = document.querySelector('#openBtn');
const closeBtn = document.querySelector('#closeBtn');
const formDialog = document.querySelector('#form-dialog');

openBtn.addEventListener('click',()=>{
    formDialog.showModal();
});

closeBtn.addEventListener('click',()=>{
    addBookForm.reset();
    formDialog.close();
});
const addBookForm = document.getElementById('addBook-form');
const addBook = document.querySelector('#addBook');
formDialog.addEventListener('submit',(e)=>{
    e.preventDefault();
    const formData = new FormData(addBookForm);
    const data = Object.fromEntries(formData.entries());
    addBookToLibrary(data.booktitle,data.authorname,data.bookpages,data.readstatus);
    addBookForm.reset();
    formDialog.close();
});

displaySection.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.removeBook');
    const statusBtn = e.target.closest('.changeStatus');

    if (!removeBtn && !statusBtn) return;

    const card = e.target.closest('.book-card');
    const bookId = card?.dataset.id;
    if (!bookId) return;

    const index = myLibrary.findIndex((book) => String(book.id) === bookId);
    if (index === -1) return;

    if (removeBtn) {
        myLibrary.splice(index, 1);
        displayBooks();
    } else if (statusBtn) {
        myLibrary[index].changeStatusFxn();
        displayBooks();
    }
});