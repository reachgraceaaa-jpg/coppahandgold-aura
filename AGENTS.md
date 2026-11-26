# Project conventions

- Use the shared `.brand-mark` class for brand wordmarks across navigation, hero brand lines, and footer so typography stays coherent.
- Keep homepage photo grading and readability overlays in global CSS classes with semantic tokens so visual treatment remains centrally tunable.
- Build standalone informational pages as React Router page components that reuse the shared navigation and footer, keeping each page's content focused.