# BookSpace — Digital Recommendation Library

A responsive digital book catalogue where users can discover books, explore different genres, and create their own reading list.

## About the Project

BookSpace is a frontend web application developed as a final project for the Introduction to Web Design course at Manash Kozybayev North Kazakhstan University.

The website provides a simple and convenient way to browse a collection of books and find interesting titles.

## Features

- **Book Catalogue** — browse a collection of 10 books.
- **Search** — find books by title or author.
- **Genre Filtering** — filter books by their genres.
- **Sorting** — sort books by title, rating, publication year, or featured order.
- **Reading List** — save and remove books from your personal reading list.
- **Book Details** — open a dialog with additional information about each book.
- **Responsive Design** — works on mobile phones, tablets, and desktop screens.

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Custom CSS
- Lucide React

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/VelikoeDerevo/bookspace.git
```

### 2. Open the project folder

```bash
cd bookspace
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Build the project

```bash
npm run build
```

## Project Structure

```text
src/
├── app/
├── components/
│   ├── BookSpace.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── BookCard.tsx
│   ├── CatalogToolbar.tsx
│   ├── BookDetailsModal.tsx
│   └── EmptyState.tsx
└── data/
    └── books.ts
```

## Deployment

The project is deployed on Vercel:

https://bookspace-cyan.vercel.app

## Author

**Daniil Petrishchev**

Group: ISM25-2

Manash Kozybayev North Kazakhstan University

Course: Introduction to Web Design
