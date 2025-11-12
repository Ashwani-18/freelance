# Image Setup Guide

This guide explains where to add images and how to use them in your Crexbet99 website.

## 📁 Image Folders

Two folders are available for images:

### 1. `public/images/` - Static Images (Recommended for most cases)
- **Location**: `client/public/images/`
- **Usage**: Reference directly in HTML/JSX
- **Best for**: Large images, images that don't change often
- **Example**: `<img src="/images/hero-cricket.jpg" alt="Cricket" />`

### 2. `src/images/` - Imported Images
- **Location**: `client/src/images/`
- **Usage**: Import in React components
- **Best for**: Small images, images processed by webpack
- **Example**: 
  ```jsx
  import heroImage from './images/hero-cricket.jpg';
  <img src={heroImage} alt="Cricket" />
  ```

## 🖼️ Required Images

### Hero Section
- **File**: `hero-cricket.jpg` or `hero-cricket.png`
- **Recommended size**: 1200x600px or larger
- **Location**: `public/images/hero-cricket.jpg`
- **Usage**: Main hero image

### Welcome Section
- **File**: `cricket-main.jpg` or `cricket-main.png`
- **Recommended size**: 800x400px or larger
- **Location**: `public/images/cricket-main.jpg`
- **Usage**: Main cricket image in welcome section

### Services Section
- **File 1**: `customer-support.jpg`
- **File 2**: `betting-predictions.jpg`
- **Recommended size**: 600x400px each
- **Location**: `public/images/customer-support.jpg`, `public/images/betting-predictions.jpg`
- **Usage**: Service card images

### Gallery Section
- **File 1**: `cricket-1.jpg`
- **File 2**: `cricket-2.jpg`
- **Recommended size**: 800x600px each
- **Location**: `public/images/cricket-1.jpg`, `public/images/cricket-2.jpg`
- **Usage**: Gallery images

### Logo (Optional)
- **File**: `logo.png` or `logo.svg`
- **Recommended size**: 200x60px (or scalable SVG)
- **Location**: `public/images/logo.png`
- **Usage**: Company logo in navigation

## 🚀 How to Add Images

### Step 1: Add Images to Folder
1. Place your images in `client/public/images/` folder
2. Use descriptive file names (e.g., `hero-cricket.jpg`)

### Step 2: Update App.js

#### Option A: Using Public Folder (Easiest)
1. Open `client/src/App.js`
2. Find the image placeholder you want to replace
3. Uncomment the image tag and comment out the gradient placeholder

Example for Hero Section:
```jsx
<div className="hero-image">
  {/* Uncomment this line and add your image */}
  <img src="/images/hero-cricket.jpg" alt="Cricket" className="hero-img floating" />
  
  {/* Comment out this gradient placeholder */}
  {/* <div className="cricket-bg floating"></div> */}
</div>
```

#### Option B: Using Imported Images
1. Add images to `client/src/images/` folder
2. Uncomment the import statements at the top of `App.js`
3. Uncomment the image tags in the component

Example:
```jsx
// At the top of App.js, uncomment:
import heroImage from './images/hero-cricket.jpg';

// In the component, uncomment:
<img src={heroImage} alt="Cricket" className="hero-img floating" />
```

## 📝 Image Locations in Code

### 1. Hero Section Image
**File**: `App.js` (around line 94-102)
```jsx
<div className="hero-image">
  <img src="/images/hero-cricket.jpg" alt="Cricket" className="hero-img floating" />
</div>
```

### 2. Welcome Section Image
**File**: `App.js` (around line 111-119)
```jsx
<div className="cricket-image-placeholder">
  <img src="/images/cricket-main.jpg" alt="Cricket" className="main-image slide-in-left" />
</div>
```

### 3. Service Card Images
**File**: `App.js` (around line 136-160)
```jsx
<div className="service-image">
  <img src="/images/customer-support.jpg" alt="Customer Support" className="service-img" />
</div>
```

### 4. Gallery Images
**File**: `App.js` (around line 170-190)
```jsx
<div className="gallery-item zoom-on-hover">
  <img src="/images/cricket-1.jpg" alt="Cricket Match" className="gallery-img" />
</div>
```

## 🎨 Image Format Recommendations

### Formats:
- **JPG/JPEG**: Best for photos (smaller file size)
- **PNG**: Best for images with transparency
- **SVG**: Best for logos and icons (scalable, small file size)
- **WebP**: Modern format with better compression (recommended if supported)

### Optimization Tips:
1. **Compress images** before adding them (use tools like TinyPNG, ImageOptim)
2. **Use appropriate sizes** - don't use 2000x2000px images if you only need 800x600px
3. **Use WebP format** when possible for better performance
4. **Add alt text** for accessibility and SEO

## 🔧 Quick Start Example

1. **Add your hero image**:
   - Save as: `client/public/images/hero-cricket.jpg`
   - In `App.js`, line 96, uncomment:
     ```jsx
     <img src="/images/hero-cricket.jpg" alt="Cricket" className="hero-img floating" />
     ```
   - Comment out line 102 (the gradient placeholder)

2. **Test it**:
   ```bash
   cd client
   npm start
   ```

3. **Repeat for other images** as needed

## 📱 Responsive Images

The CSS is already set up to handle responsive images. Images will:
- Scale properly on all devices
- Maintain aspect ratio with `object-fit: cover`
- Have smooth hover effects
- Work with existing animations

## 🎯 Tips

1. **Start with one image** - Add the hero image first to test
2. **Use consistent naming** - Follow the naming convention (e.g., `cricket-1.jpg`, `cricket-2.jpg`)
3. **Optimize images** - Compress images to improve page load speed
4. **Add alt text** - Always include descriptive alt text for accessibility
5. **Test on mobile** - Make sure images look good on mobile devices

## ❓ Troubleshooting

### Image not showing?
- Check the file path is correct
- Ensure the image file exists in the correct folder
- Check the browser console for errors
- Make sure you've uncommented the image tag and commented out the placeholder

### Image too large/small?
- Adjust the CSS in `App.css` for the specific image class
- Resize the image file itself
- Check the `object-fit` property in CSS

### Image not loading?
- Restart the development server after adding images
- Clear browser cache
- Check file permissions

## 📚 Additional Resources

- [React Image Handling](https://create-react-app.dev/docs/adding-images-fonts-and-files/)
- [Image Optimization Tools](https://tinyjpg.com/)
- [WebP Converter](https://cloudconvert.com/jpg-to-webp)

---

**Note**: The website will work with gradient placeholders if you don't add images immediately. You can add images gradually as you get them.











