async function loadQuotes() {
    const quotesUrl = 'https://dummyjson.com/quotes';
    const quotesList = document.getElementById('quotes-list');
    try {
        const response = await fetch(quotesUrl);
        const json = await response.json();
        showQuotes(Array.isArray(json.quotes) ? json.quotes : []);
    } catch (_) {
        quotesList.textContent = 'No quotes available (offline).';
    }
}

function showQuotes(quotes) {
    const quotesList = document.getElementById('quotes-list');
    if (!quotes.length) {
        quotesList.textContent = 'No quotes to show.';
        return;
    }
    quotesList.innerHTML = '';
    quotes.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'quote-card';
        const quoteText = document.createElement('p');
        quoteText.className = 'quote-text';
        quoteText.textContent = item.quote;
        const meta = document.createElement('div');
        meta.className = 'quote-meta';
        meta.textContent = `#${item.id} — ${item.author}`;
        card.appendChild(quoteText);
        card.appendChild(meta);
        quotesList.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', loadQuotes);


