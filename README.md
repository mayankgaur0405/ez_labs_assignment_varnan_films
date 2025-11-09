# Varnan Films - Front-End Intern Assessment

A single-page responsive web application built with React.js and Vite, recreating the Varnan Films homepage design.

## 🚀 Features

- **Fully Responsive Design** - Works seamlessly on mobile, tablet, and desktop devices
- **Modern UI/UX** - Beautiful, clean design matching the Figma specifications
- **Contact Form** - Integrated contact form with API endpoint support
- **Smooth Animations** - Subtle transitions and hover effects
- **Component-Based Architecture** - Clean, maintainable React components

## 📋 Sections

1. **Header/Navigation** - Fixed header with logo and navigation menu
2. **Hero Section** - Main landing section with mandala background and company introduction
3. **About Section** - Sticky note, India Gate illustration, and team silhouettes
4. **Statistics Section** - Display of projects, clients, and team statistics
5. **Services Section** - Three Polaroid-style service cards (Film Production, Branding, Art Curation)
6. **Video Section** - "The Highlight Reel" video player section
7. **Contact Section** - Contact form with API integration

## 🛠️ Tech Stack

- **React.js** (v19.1.1)
- **Vite** (v7.1.7) - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Google Fonts** - Playfair Display, Dancing Script, Inter

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (optional):
```env
VITE_API_ENDPOINT=https://your-api-endpoint.com/contact
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 🔧 Configuration

### API Endpoint

The contact form is configured to use an API endpoint. You can set it in two ways:

1. **Environment Variable** (Recommended):
   - Create a `.env` file in the root directory
   - Add: `VITE_API_ENDPOINT=https://your-api-endpoint.com/contact`

2. **Direct Code Edit**:
   - Edit `src/components/Contact.jsx`
   - Update the `API_ENDPOINT` constant

### Contact Form

The contact form includes the following fields:
- Name (required)
- Email (required)
- Phone (optional)
- Message (required)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Design Details

- **Color Palette**:
  - Peach Background: `#FFF8F5`
  - Coral: `#F0A89B`
  - Orange-Red: `#E53935`
  - Dark Blue: `#3F51B5`
  - Navy: `#1E3A8A`

- **Typography**:
  - Headings: Playfair Display (serif)
  - Script Text: Dancing Script
  - Body: Inter (sans-serif)

## 📝 Project Structure

```
ezlabs/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Statistics.jsx
│   │   ├── Services.jsx
│   │   ├── Video.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚢 Deployment

### Quick Deploy Options

#### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New Project" and import your repository
4. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click "Deploy"

#### Option 2: Netlify
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in with GitHub
3. Click "Add new site" → "Import an existing project"
4. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click "Deploy site"

#### Option 3: GitHub Pages
1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Source: Deploy from a branch → `main` / `dist` folder
4. Or use the included GitHub Actions workflow (`.github/workflows/deploy.yml`)

### Manual Build
```bash
npm run build
```
The `dist` folder will contain the production-ready files.

## 📄 License

This project is created for the EZ Labs Front-End Intern Assessment.

## 👤 Author

Built for EZ Labs Front-End Intern position assessment.

---

## 📮 Postman Collection

A Postman collection is included (`postman_collection.json`) for testing the contact form API:

- **Endpoint**: `https://vernanbackend.ezlab.in/api/contact-us/`
- **Method**: POST
- **Import**: Import `postman_collection.json` into Postman to test the API

The collection includes example requests and expected responses.

---

**Note**: The API endpoint is already configured in the Contact component. No environment variables needed.
