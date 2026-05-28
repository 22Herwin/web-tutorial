# Web Tutor - Project Structure

A clean, organized folder structure for hosting multiple web development tutorials.

## Folder Structure

```
/workspace
├── index.html              # Main landing page with all tutorial cards
├── script.js               # Global JavaScript (component loader, interactions)
├── style.css               # Global styles
├── README.md               # This file
│
├── routes/                 # Tutorial route pages (one per tutorial)
│   ├── react-setup.html    # React + TS + Tailwind v4 tutorial
│   └── [tutorial-name].html # Add new tutorials here
│
└── components/             # Reusable UI components
    ├── shared/             # Components used across all tutorials
    │   ├── header.html     # Site header with progress bar
    │   ├── footer.html     # Site footer
    │   ├── hero.html       # Hero section for tutorials
    │   └── nav.html        # Navigation links
    │
    └── react-setup/        # Components specific to React Setup tutorial
        ├── steps-1-3.html  # Steps 1, 2, 3 (Prerequisites, Create Project, Install Tailwind)
        ├── steps-4-5.html  # Steps 4, 5 (Configure Vite, Setup CSS)
        ├── steps-6-7.html  # Steps 6, 7 (Test Setup, Run & Verify)
        └── summary.html    # Quick reference summary
```

## Adding a New Tutorial

### 1. Create Tutorial Route
Create a new file in `routes/` following the pattern:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your Tutorial Title</title>
  <link href="https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.0/index.css" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="../style.css">
</head>
<body class="bg-gray-50 text-gray-900">
  <div class="min-h-screen">
    <!-- Header -->
    <div data-component="header" data-src="../components/shared/header.html" class="sticky top-0 z-10"></div>
    
    <main class="max-w-6xl mx-auto px-4 py-12">
      <!-- Back to Tutorials -->
      <div class="mb-6">
        <a href="../index.html" class="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
          <span>←</span> Back to Tutorials
        </a>
      </div>
      
      <!-- Hero Section -->
      <div data-component="hero" data-src="../components/shared/hero.html"></div>
      
      <!-- Navigation -->
      <div data-component="nav" data-src="../components/shared/nav.html"></div>
      
      <!-- Your Tutorial Steps -->
      <div data-component="steps-1-3" data-src="../components/[tutorial-name]/steps-1-3.html"></div>
      
      <!-- Step Controls -->
      <div data-step-controls class="flex flex-wrap items-center justify-between gap-3 mt-8">
        <button type="button" data-step-prev class="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Previous</button>
        <span data-step-counter class="text-sm text-gray-500">Step 1 of X</span>
        <button type="button" data-step-next class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Next</button>
      </div>
      
      <!-- Summary -->
      <div data-component="summary" data-src="../components/[tutorial-name]/summary.html"></div>
    </main>
    
    <!-- Footer -->
    <div data-component="footer" data-src="../components/shared/footer.html"></div>
  </div>

  <script src="../script.js"></script>
</body>
</html>
```

### 2. Create Tutorial Components Folder
Create a new folder in `components/` with your tutorial name:

```bash
mkdir components/[tutorial-name]
```

### 3. Add Tutorial-Specific Components
Add your step components:
- `steps-1-3.html` - First set of steps
- `steps-4-5.html` - Middle steps (adjust numbering as needed)
- `steps-6-7.html` - Final steps (adjust numbering as needed)
- `summary.html` - Quick reference/summary section

### 4. Update index.html
Add a new tutorial card in `index.html` linking to your route:

```html
<a href="routes/[tutorial-name].html" class="tutorial-card group block">
  <!-- Card content -->
</a>
```

## Component Naming Convention

- **Shared components**: Use generic names (`header.html`, `footer.html`, etc.)
- **Tutorial-specific components**: Prefix with tutorial name in folder structure
- **Step files**: Group logically (e.g., `steps-1-3.html`, `steps-4-5.html`)

## Benefits of This Structure

1. **Scalability**: Easy to add new tutorials without cluttering the root directory
2. **Organization**: Clear separation between shared and tutorial-specific components
3. **Maintainability**: Each tutorial has its own isolated component folder
4. **Reusability**: Shared components (header, footer, hero) are DRY
5. **Clean Routes**: All tutorial pages live in `/routes` for easy navigation
