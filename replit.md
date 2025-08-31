# شركة الأدوية المتقدمة (Advanced Pharmaceutical Company)

## Overview

This is a static Arabic pharmaceutical company website built with vanilla HTML, CSS, and JavaScript. The site uses right-to-left (RTL) layout and serves as a corporate presence for a pharmaceutical company. It features a modern, responsive design with a focus on accessibility and user experience in Arabic language markets.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure HTML/CSS/JavaScript**: No frameworks or build tools, keeping the architecture simple and lightweight
- **RTL Layout Support**: Built specifically for Arabic content with `dir="rtl"` and right-to-left text alignment
- **Responsive Design**: Mobile-first approach with CSS media queries for cross-device compatibility
- **Component-Based CSS**: Modular CSS structure with semantic class names for maintainability

### Design System
- **Typography**: Uses Google Fonts (Tajawal) specifically designed for Arabic text rendering
- **Color Scheme**: Professional blue-based palette (#2c5aa0 primary) appropriate for healthcare/pharmaceutical branding
- **Navigation**: Sticky header with mobile hamburger menu for optimal user experience
- **Layout**: Container-based layout system with consistent spacing and alignment

### JavaScript Features
- **Mobile Navigation**: Toggle functionality for responsive menu
- **Smooth Scrolling**: Enhanced user experience for anchor navigation
- **Intersection Observer**: Fade-in animations for elements coming into view
- **Event Handling**: Comprehensive click and scroll event management

### File Structure
- `index.html`: Main landing page with hero section and company introduction
- `contact.html`: Contact page with company information (appears incomplete)
- `styles.css`: Comprehensive stylesheet with RTL-specific styling
- `script.js`: Interactive functionality and user experience enhancements

## External Dependencies

### Fonts
- **Google Fonts (Tajawal)**: Arabic font family with multiple weights (300, 400, 500, 700) for proper Arabic text rendering

### Browser APIs
- **Intersection Observer API**: For scroll-based animations and viewport detection
- **DOM Events API**: For user interaction handling
- **CSS Grid/Flexbox**: For responsive layout management

### No Backend Dependencies
- Pure client-side application with no server requirements
- No database connections or external API integrations
- No authentication or user management systems
- Static hosting compatible (can be deployed to any web server or CDN)