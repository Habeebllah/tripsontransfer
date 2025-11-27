# GetTranzport Web app

GetTranzport is a modern web application built with Next.js, designed to provide seamless ride-sharing and delivery services. This platform aims to connect users with reliable drivers for efficient transportation and package delivery.

## Features

*   **Ride Booking**: Users can easily book rides to their desired destinations.
*   **Delivery Services**: Facilitates quick and reliable package delivery.
*   **Driver Management**: Tools for managing driver availability and routes.
*   **User-Friendly Interface**: Intuitive design for a smooth user experience.
*   **Responsive Design**: Optimized for various devices, from desktops to mobile phones.

## Technologies Used

*   **Next.js**: React framework for production.
*   **React**: Frontend library for building user interfaces.
*   **TypeScript**: Strongly typed superset of JavaScript.
*   **Tailwind CSS**: A utility-first CSS framework for rapid UI development.
*   **Shadcn/ui**: Reusable UI components built with Tailwind CSS and Radix UI.
*   **Zod**: Schema declaration and validation library.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have the following installed:

*   Node.js (v18.x or higher)
*   npm (v9.x or higher) or yarn (v1.x or higher) or pnpm (v8.x or higher) or bun (v1.x or higher)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/tripson-transfer.git
    cd tripson-transfer
    ```
2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

### Running the Development Server

To start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page auto-updates as you edit the files.

### Building for Production

To build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
# or
bun build
```

Then, to run the built application:

```bash
npm start
# or
yarn start
# or
pnpm start
# or
bun start
```

## Project Structure

The project follows a standard Next.js application structure with additional organization for components and utilities:

```
.
├── public/                 # Static assets (images, fonts, svgs)
├── src/
│   ├── app/                # Next.js app router pages and layouts
│   │   ├── (root)/         # Root layout and pages
│   │   └── favicon.ico
│   │   └── globals.css
│   │   └── layout.tsx
│   ├── components/         # Reusable UI components
│   │   ├── auth/
│   │   ├── main/           # Main application components (footer, header, landing)
│   │   └── ui/             # Shadcn/ui components and custom UI elements
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions and libraries
│   ├── utils/              # General utility files
│   └── ...
├── .gitignore
├── next.config.ts
├── package.json
├── README.md
├── tsconfig.json
└── ...
```

## Learn More

To learn more about Next.js, take a look at the following resources:

*   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
*   [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
