# React Movie App 🎬

This project is a simple movie app built with React and React Router. It allows you to showcase your favorite movies or TV shows, add new ones, filter them by title or rating, and view detailed descriptions with trailers.

## Features

- **Display Movies:** View a list of your favorite movies or TV shows.
- **Add Movie:** Add a new movie with a title, description, poster URL, rating, and trailer link.
- **Filter Movies:** Filter the movie list by title or rating.
- **Movie Details & Trailer:** Click a movie card to view its description and watch the embedded trailer.
- **Navigation:** Easily navigate back to the home page from the description page.
- **React Hooks:** Uses `useState` and other React hooks for state management.
- **React Router:** Handles navigation between views.

## Components

- **MovieCard:** Displays individual movie details.
- **MovieList:** Renders a list of `MovieCard` components.
- **Filter:** Allows filtering movies by title and rating.
- **AddMovie:** Modal/form to add a new movie.
- **MovieDescription:** Shows the movie's description and embedded trailer.

## Movie Attributes

Each movie has the following attributes:
- `title`: The name of the movie or TV show.
- `description`: A short description.
- `posterURL`: A link to the movie poster image.
- `rating`: A numeric rating.
- `trailerLink`: An embed video link for the trailer.

## Getting Started

1. **Clone the repository:**
   ```
   git clone https://github.com/Phenomenal5/Front-End-Development-React-Router.git
   cd react-movie-app
   ```
2. **Install Dependencies:**
    `npm install`
3. **Run the app:**
    `npm start`
4. **Open `http://localhost:3000` to view it in your browser.**

## Folder Structure

```
react-router/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddMovie.jsx
│   │   ├── Filter.jsx
│   │   ├── MovieCard.jsx
│   │   ├── MovieList.jsx
│   │   └── MovieDescription.jsx
│   ├── App.js
│   ├── index.js
│   └── ...other files
├── package.json
└── README.md
```

## Usage

- Click **Add Movie** to open the form and add a new movie.
- Use the filter inputs to search movies by title or filter by rating.
- Click a movie card to view its description and trailer.
- Use the navigation button to return to the home page.

## Technologies Used

- React
- React Router
- JavaScript (ES6+)
- Tailwind CSS (for styling)

## License
This project is for educational purposes.
