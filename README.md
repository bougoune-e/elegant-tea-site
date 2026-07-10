# 🍵 Monsieur Thé - Online Bubble Tea & Beverage Shop

**Elegant Tea Site** is a modern e-commerce web application for **Monsieur Thé**, an online bubble tea and beverage shop located in Lomé, Togo. This platform enables customers to browse, customize, and order premium bubble teas, specialty coffee drinks, fresh juices, smoothies, pastries, and signature creations—all with a sleek, user-friendly interface.

## ✨ Key Features

- **Product Catalog** - Browse 30+ menu items across 6 categories:
  - 🍵 **Bubble Teas** (classic, milk teas with pearls, jelly, toppings)
  - ☕ **Coffee Drinks** (americano, latte, espresso with flavored options)
  - 🥤 **Fresh Juices** (bissap, coconut, ginger, watermelon, lemon & honey)
  - 🧋 **Smoothies** (avocado, pineapple, mango, papaya)
  - 🥐 **Pastries** (cookies, waffles with various toppings)
  - 🎯 **Specialty Items** (signature Pilon creations)

- **Smart Cart System** - Add items with custom options (drink temperature), manage quantities, remove items, and view real-time totals

- **Product Filtering** - Filter menu items by category with instant preview

- **Customization Options** - Select drink temperature (hot/iced) and size variants for applicable items

- **User Authentication** - Login modal for customer account access

- **Delivery Information** - Dedicated delivery details modal

- **Contact & Information** - Direct messaging form, location info, phone number, email, business hours

- **Social Integration** - Direct links to Facebook, Instagram, and TikTok pages

- **Responsive Design** - Optimized for desktop and mobile devices

## 🏗️ Architecture

```
src/
  components/        Core React components for UI sections
    Header.jsx          Navigation bar with cart, delivery, login buttons
    HeroSection.jsx     Landing banner with call-to-action
    ProductList.jsx     Main product grid with filtering & cart integration
    Cart.jsx            Shopping cart modal with item management
    ProductOptionsModal.jsx  Customization dialog (temperature, size selection)
    Contact.jsx         Contact info, form, and social links
    AboutSection.jsx    Business story and mission
    Locations.jsx       Store location details
    LoginModal.jsx      Authentication entry point
    DeliveryModal.jsx   Delivery information & policies
    [other UI components]
  
  context/
    CartContext.jsx     React Context for global cart state management
  
  data/
    product.js          Product database (30 items with prices, images, descriptions)
  
  App.jsx             Main app component orchestrating page layout
  main.jsx            React DOM entry point
  index.css           Global styling
  App.css             Component-level styles
```

**How it works:**
1. User loads the page with **Header** (logo + navigation) and **HeroSection** (promotional banner)
2. Browses products in **ProductList** filtered by category via **MenuNav**
3. Clicks "Ajouter au panier" (Add to Cart) → **ProductOptionsModal** appears for customization
4. Options validated and item added to global **CartContext**
5. Views cart via **Header** button → **Cart** modal shows items, totals, and checkout options
6. Can access **AboutSection**, **Locations**, **Contact**, and social links via navigation
7. Authentication and delivery info accessible via header buttons

## 🚀 How to Run

### Prerequisites
- **Node.js** 18+ and npm 9+

### Development Server
```bash
# Install dependencies
npm install

# Start dev server with hot reload
npm run dev
```
The app will be available at `http://localhost:5173` with Vite's HMR enabled.

### Build for Production
```bash
# Create optimized build
npm run build

# Preview production build locally
npm run preview
```

### Code Quality
```bash
# Run ESLint checks
npm run lint
```

## 📊 Tech Stack

- **Language:** JavaScript (with React type hints)
- **Framework:** React 18.2 + Vite 5
- **Build Tool:** Vite (fast module bundling, HMR)
- **State Management:** React Context API (CartContext)
- **Styling:** CSS3 with custom stylesheets per component
- **Icons:** Font Awesome 6.4
- **Package Manager:** npm

## 📁 Product Data

Products are stored in `src/data/product.js` as a static array with:
- **id** - Unique identifier (e.g., `prd-001`)
- **name** - Display name in French
- **price** - Single or dual pricing (small/medium sizes)
- **image** - Path to product image in `/public/Pictures/`
- **category** - One of: `tea`, `coffee`, `juice`, `smoothie`, `pastry`, `specialty`
- **description** - Short French description

Example:
```javascript
{
  id: 'prd-015',
  name: 'Thé au lait aux haricots rouges',
  price: '1000f / 1100f',
  image: 'Pictures/the au lait aux haricots rouges.jpg',
  category: 'tea',
  description: 'Thé au lait crémeux aux haricots rouges'
}
```

## 🎯 Business Details

- **Shop Name:** Monsieur Thé (Mr. Tea)
- **Location:** Rue de Commerce, Lomé, Togo
- **Phone:** 98 17 21 21
- **Email:** shiyiyyds05@163.com
- **Hours:** Currently open (stated on site)
- **Dine-in Available:** Yes
- **Social Media:**
  - Facebook: [Monsieur Thé Profile](https://www.facebook.com/profile.php?id=100075443697842)
  - Instagram: [@monsieurtheenafrique](https://www.instagram.com/monsieurtheenafrique/reels/)
  - TikTok: [@monsieurtheenafrique](https://www.tiktok.com/@monsieurtheenafrique)

## 🔄 Future Enhancement Ideas

- **Backend Integration** - Connect to a database for dynamic products, orders, and user accounts
- **Payment Gateway** - Integrate payment systems (card, mobile money for West Africa)
- **Order Management** - Track order status and delivery
- **User Accounts** - Persistent logins, order history, saved preferences
- **Admin Dashboard** - Manage inventory, prices, and orders
- **Multi-language Support** - Add English alongside French
- **Reviews & Ratings** - Customer feedback system
- **Loyalty Program** - Rewards for repeat customers

## 📄 License

Not specified. Add a LICENSE file if publishing.

---

**Enjoy your bubble tea! 🍵✨**
