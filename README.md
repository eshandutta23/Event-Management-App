# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Architecture Overview

This application is a frontend-only event management portal built as a React single-page application. The current implementation focuses on UI flows for vendor browsing, cart-like ordering, guest-list handling, and order status views, with state managed client-side in memory rather than through a backend API.

```mermaid
flowchart TD
    A[User Browser] --> B[React 19 SPA]
    B --> C[App Shell / Auth Views]
    B --> D[Feature Components]
    C --> E[Local Component State]
    D --> E
    E --> F[Static Mock Data Models]
    B --> G[Styling Layer]
    G --> H[Global CSS + Inline Style Tokens]
    B --> I[Recharts Visualization]
    B --> J[Testing Layer]
    J --> K[Jest + Testing Library]
    B --> L[Build Toolchain]
    L --> M[react-scripts / Webpack / Babel]
```

### Technical stack in brief
- Frontend runtime: React 19 with React DOM for component rendering and virtual DOM updates.
- UI composition: functional components and hooks such as useState to manage auth, filters, modal-like overlays, and form interactions.
- State model: in-memory data structures for vendors, products, items, and UI state; there is no live database or API layer yet.
- Styling: a dark theme implemented through a shared design-token object, global CSS rules, and component-level inline styles for rapid UI composition.
- Visualization: Recharts is used for chart-style data displays where needed.
- Quality and tooling: Jest, Testing Library, and Web Vitals support unit/component testing and performance measurement.
- Build pipeline: react-scripts bundles the app with Webpack and Babel for development, testing, and production builds.

### Architectural takeaway
The project is optimized for rapid prototyping and demo-ready user experience rather than enterprise-scale backend integration. Its architecture is intentionally simple: a thin presentation layer, client-side state, static domain data, and a modern build toolchain.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
