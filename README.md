# Tazatrolly

Online grocery store with a customer website, an Android/iOS app and an admin panel. All three use the same Express and MongoDB API.

![Store home page](docs/screenshots/store-home.png)

## What it does

**Customers**
- Browse by category, search products, and see related items on the product page
- Add to cart as a guest or while signed in, and keep a wishlist
- Sign up with a verification code sent by email, and reset a forgotten password
- Place cash on delivery orders and check the order status
- Rate and review products

**Admin**
- See total users, orders, products and sales, plus the best selling products
- Add, edit and delete products and categories, with image upload to Cloudinary
- Manage customers and orders

| Cart | Product page |
|---|---|
| ![Cart](docs/screenshots/store-cart.png) | ![Product](docs/screenshots/store-product.png) |

| Admin dashboard | Admin orders |
|---|---|
| ![Dashboard](docs/screenshots/admin-dashboard.png) | ![Orders](docs/screenshots/admin-orders.png) |

The products, customers and orders in these screenshots are sample data.

## Project layout

| Folder | What is in it | Built with |
|---|---|---|
| `backend` | REST API | Node.js, Express, Mongoose, JWT, Multer, Nodemailer |
| `web` | Customer website | React 18, React Router |
| `admin` | Admin panel | React 18, React Router |
| `mobile` | Customer app | React Native, Expo 52 |

## Running it

You need Node.js 18 or newer and MongoDB. Image upload needs a free Cloudinary account, and the email features need an SMTP account.

Start the API first:

```bash
cd backend
npm install
cp .env.example .env     # fill in MONGO_URI and SECRET_CODE at least
npm start                # http://localhost:4000
```

Then the website or the admin panel:

```bash
cd web                   # or: cd admin
npm install --legacy-peer-deps
cp .env.example .env
npm start
```

For the mobile app, copy `.env.example` to `.env` in `mobile`, set `EXPO_PUBLIC_API_URL` to an address your phone or emulator can reach, then run `npm install` and `npx expo start`.

There is no sign-up page for admins. Register a normal account, then set `isAdmin` to `true` on that user in MongoDB.

## API overview

| Route | Purpose | Access |
|---|---|---|
| `/api/products`, `/api/category` | Read products and categories | Open |
| `/api/products`, `/api/category` (write) | Create, update, delete | Admin |
| `/api/users` | Register, verify, log in, profile, reviews | Mixed |
| `/api/cart`, `/api/wishlist` | Cart and wishlist | Signed in |
| `/api/order` | Place an order, order history, status | Mixed, guests can order |
| `/api/dashboard` | Stats, users, orders | Admin, except login and password reset |

## Known limits

- Card payment is not finished. The API turns down card orders, so checkout is cash on delivery only.
- The order total is sent by the client. The server should work it out from product prices before this is used for real sales.
- There are no automated tests yet.
