# YouTube Videos Listing App

A React application that fetches and displays YouTube videos from the FreeAPI, featuring search functionality, sorting options, and pagination. Built with Vite for fast development and modern React.

## Features

- **Search Videos**: Search for videos by query with debounced input (2-second delay)
- **Sort Options**: Sort videos by most liked, most viewed, latest, or oldest
- **Pagination**: Navigate through pages of video results
- **Responsive Design**: Clean, YouTube-like interface that works on all devices
- **Video Cards**: Display video thumbnails, titles, channel names, view counts, like counts, and publish dates

## Technologies Used

- **React**: Frontend library for building the user interface
- **Vite**: Build tool for fast development and optimized production builds
- **FreeAPI**: External API for fetching YouTube video data
- **CSS**: Custom styling for a modern, responsive design

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd "freeapi - youtube videos listing"
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the development server:

   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

To build the app for production:

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
src/
├── components/
│   └── Video.jsx          # Video card component
├── App.jsx                # Main application component
├── App.css                # Application styles
├── index.css              # Global styles
└── main.jsx               # Application entry point
```

## API Usage

The app uses the FreeAPI YouTube endpoint: `https://api.freeapi.app/api/v1/youtube/videos`

Query parameters:

- `page`: Page number for pagination
- `query`: Search query string
- `sortBy`: Sorting option (mostLiked, mostViewed, latest, oldest)
