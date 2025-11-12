# Source Images Folder

Place images here if you want to import them directly in your React components.
This method allows webpack to process and optimize the images.

## Usage:
```jsx
import heroImage from './images/hero-cricket.jpg';
import logo from './images/logo.png';

<img src={heroImage} alt="Cricket" />
```

## Benefits:
- Images are processed by webpack
- Better optimization
- File names are hashed for cache busting
- Smaller bundle sizes

## When to use this folder:
- Images that are imported directly in components
- Images that need webpack processing
- Smaller images that should be bundled

