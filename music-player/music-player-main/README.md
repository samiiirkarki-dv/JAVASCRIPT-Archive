# Aapify Music Player

Aapify is a web-based music player application that allows users to play songs, view time-synced lyrics, manage a favorites list, and navigate through a playlist. The app features a modern, dark-themed interface with purple accents and includes a simple login system for user authentication. Built with HTML, CSS, and JavaScript, Aapify is responsive and works across desktop and mobile devices.

## Features

- **Login System**: Users must log in with demo credentials (`aapuser` / `aap123`) to access the music player.
- **Music Playback**: Play, pause, skip to the next or previous song, and seek through tracks using a progress bar.
- **Time-Synced Lyrics**: Lyrics are displayed and highlighted in real-time as the song plays, with smooth scrolling.
- **Favorites List**: Users can add or remove songs from a favorites list, which persists across sessions using `localStorage`.
- **Playlist**: A dynamic playlist displays all available songs with their posters, titles, and artists.
- **Responsive Design**: The app adapts to different screen sizes, hiding the sidebar and playlist on smaller devices.
- **Modern UI**: A sleek, dark theme with purple accents, using the Bricolage Grotesque font and Font Awesome icons.

## Demo

- **Login Credentials**: Use `username: aapuser` and `password: aap123` to log in.
- **Songs**: Includes 12 popular songs by artists like Billie Eilish, The Weeknd, Dua Lipa, Harry Styles, Ariana Grande, and more.

## Prerequisites

To run Aapify locally, you need:
- A modern web browser (e.g., Chrome, Firefox, Edge).
- A local server (e.g., Live Server in VS Code, XAMPP, or Node.js `http-server`) to serve the files, as the app uses local MP3 and image files.
- The song files (`.mp3`) and poster images (`.jpg`) in the correct folders (`songs/` and `posters/`).

## Installation

1. **Clone or Download the Repository**:
   ```bash
   git clone https://github.com/prashantkoirala465/music-player.git
   ```
   Or download the ZIP file and extract it.

2. **Set Up the File Structure**:
   Ensure the following files and folders are in the project directory:
   ```
   music-player/
   ├── index.html
   ├── login.html
   ├── script.js
   ├── login.js
   ├── style.css
   ├── songs/
   │   ├── ocean_eyes.mp3
   │   ├── bad_guy.mp3
   │   ├── blinding_lights.mp3
   │   ├── save_your_tears.mp3
   │   ├── dont_start_now.mp3
   │   ├── levitating.mp3
   │   ├── watermelon_sugar.mp3
   │   ├── adore_you.mp3
   │   ├── savage_love.mp3
   │   ├── positions.mp3
   │   ├── 34+35.mp3
   │   ├── stay.mp3
   ├── posters/
   │   ├── ocean.jpg
   │   ├── bad_guy.jpg
   │   ├── blinding_lights.jpg
   │   ├── save_your_tears.jpg
   │   ├── dont_start_now.jpg
   │   ├── levitating.jpg
   │   ├── watermelon_sugar.jpg
   │   ├── adore_you.jpg
   │   ├── savage_love.jpg
   │   ├── positions.jpg
   │   ├── 34+35.jpg
   │   ├── stay.jpg
   ```

3. **Run a Local Server**:
   - Using **VS Code Live Server**:
     - Open the project folder in VS Code.
     - Install the Live Server extension.
     - Right-click `index.html` and select "Open with Live Server".
   - Using **Node.js**:
     ```bash
     npm install -g http-server
     cd music-player
     http-server
     ```
     Then open `http://localhost:8080` in your browser.
   - Using **XAMPP**:
     - Place the project folder in `htdocs`.
     - Start XAMPP’s Apache server.
     - Access `http://localhost/music-player`.

4. **Access the App**:
   - Open `http://localhost:port/login.html` in your browser.
   - Log in with `aapuser` / `aap123` to access the music player.

## Usage

1. **Login**:
   - Navigate to `login.html`.
   - Enter the demo credentials (`aapuser` / `aap123`).
   - Click the "Login" button to access the music player.

2. **Music Player**:
   - **Sidebar**: View navigation options (Home, Search, Favorites, Playlists) and your favorite songs.
   - **Main Content**: See the current song’s poster, title, artist, controls, and lyrics.
     - **Controls**: Use buttons to play/pause, skip to next/previous songs, or add to favorites (heart icon).
     - **Progress Bar**: Click or drag to seek to a specific part of the song.
     - **Lyrics**: Lyrics sync with the song and scroll automatically, with the current line highlighted.
   - **Playlist**: Browse and select songs from the playlist on the right.
   - **Logout**: Click the logout button to return to the login page.

3. **Favorites**:
   - Click the heart icon to add/remove a song from your favorites.
   - Favorites appear in the sidebar and persist across sessions.

## File Structure

- **`index.html`**: The main music player page, containing the sidebar, player controls, lyrics, and playlist.
- **`login.html`**: The login page with a form for username and password.
- **`script.js`**: JavaScript for the music player, handling playback, lyrics, favorites, and navigation.
- **`login.js`**: JavaScript for the login page, managing authentication and redirection.
- **`style.css`**: CSS for styling the app, including the dark theme, purple accents, and responsive design.
- **`songs/`**: Folder containing MP3 files for the songs.
- **`posters/`**: Folder containing JPG images for song album art.

## Technologies Used

- **HTML5**: For structuring the login and music player pages.
- **CSS3**: For styling, including a responsive grid layout and custom animations.
- **JavaScript**: For dynamic functionality like playback, lyrics syncing, and favorites management.
- **Font Awesome**: For icons (e.g., music note, play/pause buttons).
- **Google Fonts**: Uses Bricolage Grotesque for typography.
- **sessionStorage**: For tracking login status during a session.
- **localStorage**: For persisting the favorites list across sessions.

## Limitations

- The login system uses hardcoded credentials (`aapuser` / `aap123`), which is not secure for production use.
- The Search and Playlists menu options are currently placeholders and not functional.
- Song files and posters must be manually added to the `songs/` and `posters/` folders.
- No volume control or error handling for missing song files.

## Future Improvements

- Implement a backend for secure user authentication and registration.
- Add search functionality to filter songs by title or artist.
- Allow users to create and manage custom playlists.
- Add volume control and shuffle/repeat options.
- Include error handling for missing or corrupted song files.
- Expand the song library with more tracks.

## Credits

- **Prashant**: Developed the login system, player controls, authentication logic, and overall styling.
- **Aaska**: Contributed song data, lyrics display, now-playing section, and logout functionality.
- **Aishmita**: Built the sidebar, playlist section, and favorites feature.

## License

This project is for educational purposes and not licensed for commercial use. Song files and posters should be used in compliance with copyright laws.

## Contact

For questions or feedback, please contact [prashantkoirala465@gmail.com] or open an issue on the GitHub repository.