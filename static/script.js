const btnAll = document.getElementById("btn-all");
const btnOne = document.getElementById("btn-one");
const btnClear = document.getElementById("btn-clear");
const bookIdInput = document.getElementById("book-id");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
        themeIcon.textContent = "☀️";
    } else {
        document.documentElement.removeAttribute("data-theme");
        themeIcon.textContent = "🌙";
    }
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
});

function showStatus(message, isError = false) {
    statusEl.textContent = message;
    statusEl.classList.remove("hidden", "error");
    if (isError) statusEl.classList.add("error");
}

function hideStatus() {
    statusEl.classList.add("hidden");
}

function clearResults() {
    resultsEl.innerHTML = "";
    hideStatus();
}

function renderBookCard(book) {
    const available = book.available !== false;
    const badge = available
        ? '<span class="badge badge-available">Available</span>'
        : '<span class="badge badge-unavailable">Unavailable</span>';

    const meta = [];
    if (book.id !== undefined) meta.push(`<span><strong>ID:</strong> ${book.id}</span>`);
    if (book.type) meta.push(`<span><strong>Type:</strong> ${book.type}</span>`);
    if (book.author) meta.push(`<span><strong>Author:</strong> ${book.author}</span>`);
    if (book.price !== undefined) meta.push(`<span><strong>Price:</strong> $${book.price}</span>`);
    if (book["current-stock"] !== undefined) meta.push(`<span><strong>Stock:</strong> ${book["current-stock"]}</span>`);

    return `
        <div class="book-card">
            <h3>${book.name || "Untitled"} ${badge}</h3>
            <div class="book-meta">${meta.join("")}</div>
        </div>
    `;
}

async function fetchAllBooks() {
    clearResults();
    showStatus("Loading books...");
    try {
        const res = await fetch("/books");
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const books = await res.json();
        hideStatus();
        if (!Array.isArray(books) || books.length === 0) {
            showStatus("No books found.");
            return;
        }
        resultsEl.innerHTML = books.map(renderBookCard).join("");
    } catch (err) {
        showStatus(`Error: ${err.message}`, true);
    }
}

async function fetchOneBook() {
    const id = bookIdInput.value.trim();
    if (!id) {
        showStatus("Please enter a book ID.", true);
        return;
    }
    clearResults();
    showStatus(`Loading book #${id}...`);
    try {
        const res = await fetch(`/book/${id}`);
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const book = await res.json();
        hideStatus();
        if (book.error) {
            showStatus(book.error, true);
            return;
        }
        resultsEl.innerHTML = renderBookCard(book);
    } catch (err) {
        showStatus(`Error: ${err.message}`, true);
    }
}

btnAll.addEventListener("click", fetchAllBooks);
btnOne.addEventListener("click", fetchOneBook);
btnClear.addEventListener("click", clearResults);
bookIdInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") fetchOneBook();
});
