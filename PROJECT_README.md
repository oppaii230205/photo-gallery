# Photo Gallery App

A responsive React application that fetches and displays photos from the Lorem Picsum API with infinite scroll and detailed photo views.

## Features

✅ **Photo Grid Display**: Responsive grid layout that adapts to different screen sizes
✅ **Infinite Scroll**: Automatically loads more photos as you scroll down
✅ **Photo Details**: Click on any photo to view full-size image with detailed information
✅ **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
✅ **Loading States**: Visual feedback during data fetching
✅ **Error Handling**: Graceful error messages for failed requests
✅ **React Router**: Clean navigation with proper URLs

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and development server
- **TailwindCSS 4** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Lorem Picsum API** - Photo data source

## Project Structure

```
src/
├── components/
│   ├── PhotoGrid.jsx        # Main grid view with infinite scroll
│   ├── PhotoCard.jsx         # Individual photo card component
│   ├── PhotoDetail.jsx       # Detailed photo view
│   └── LoadingSpinner.jsx    # Loading indicator
├── services/
│   └── photoService.js       # API integration layer
├── App.jsx                   # Root component with routing
├── App.css                   # Global styles
├── index.css                 # TailwindCSS imports
└── main.jsx                  # Application entry point
```

## Installation

1. Install dependencies:

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Routes

- `/` - Redirects to `/photos`
- `/photos` - Photo grid with infinite scroll
- `/photos/:id` - Detailed view of a specific photo

## API Integration

The app uses the [Lorem Picsum API](https://picsum.photos/) to fetch photo data:

- **List Photos**: `https://picsum.photos/v2/list?page={page}&limit={limit}`
- **Photo Images**: `https://picsum.photos/id/{id}/{width}/{height}`

### Key Features Implementation

#### Infinite Scroll

- Uses Intersection Observer API to detect when user reaches bottom
- Automatically fetches next page of photos
- Displays loading indicator during fetch
- Prevents duplicate photos with Map-based deduplication

#### Responsive Grid

- 1 column on mobile (< 640px)
- 2 columns on small tablets (≥ 640px)
- 3 columns on tablets (≥ 768px)
- 4 columns on desktop (≥ 1024px)

#### Photo Details

- Full-size image display
- Author information
- Photo dimensions
- Download link to original

## Best Practices Implemented

1. **Component Architecture**: Modular, reusable components
2. **Service Layer**: Separated API logic from UI components
3. **Error Handling**: Try-catch blocks with user-friendly error messages
4. **Loading States**: Visual feedback for async operations
5. **Performance**: Lazy loading images, intersection observer
6. **Accessibility**: Semantic HTML, proper alt text, keyboard navigation
7. **Responsive Design**: Mobile-first approach with TailwindCSS
8. **Code Organization**: Clear folder structure and file naming

## License

MIT
