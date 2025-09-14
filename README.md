AI Chat Assistant 🤖
A sleek and modern chat application interface built with React and styled beautifully with Tailwind CSS. This project provides a responsive, component-based chat screen that is both functional and easy to integrate into larger applications.

✨ Features
Stunning UI: A beautiful gradient-based new chat screen and a clean, intuitive conversation view.

Fully Responsive: Looks great on all devices, from mobile phones to desktop monitors.

State Management: Uses React's useReducer and Context API for efficient and predictable state management.

Dynamic Text Area: The message input box automatically resizes as you type.

Loading Indicators: Smooth user experience with loading animations while the assistant is "typing".

Suggested Prompts: A helpful starting screen with prompt suggestions to guide the user.

Iconography: Clean and modern icons provided by lucide-react.

🛠️ Tech Stack
Framework: React

Styling: Tailwind CSS

Language: JavaScript / TypeScript

Icons: Lucide React

🚀 Getting Started
Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

Prerequisites
Make sure you have the following installed on your machine:

Node.js (which includes npm)

Installation & Setup
Clone the repository:

git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name

Install dependencies:

npm install

Install Tailwind CSS and its peer dependencies:

npm install -D tailwindcss postcss autoprefixer

Create Tailwind CSS configuration files:

npx tailwindcss init -p

This will create tailwind.config.js and postcss.config.js.

Configure Tailwind's template paths:
Open tailwind.config.js and add the paths to all of your template files:

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

Add Tailwind directives to your main CSS file:
Open src/index.css, clear its content, and add the following lines:

@tailwind base;
@tailwind components;
@tailwind utilities;

Run the application:

npm start

The application should now be running on http://localhost:3000.

📁 File Structure
Here's a brief overview of the key files in this project:

/
├── public/
│   └── index.html
├── src/
│   ├── frontend/
│   │   └── chatbot.tsx      # Core chat component with all UI and logic
│   ├── App.js               # Main App component
│   └── index.css            # Global stylesheet with Tailwind directives
├── package.json
├── tailwind.config.js     # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration

📦 Deployment
This application is ready to be deployed!

Build the project for production:

npm run build

This command creates a build directory with a production-ready version of your app.

Deploy it!
You can deploy the build folder to any static site hosting service like:

Netlify

Vercel

GitHub Pages

🙏 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

If you have a suggestion that would make this better, please fork the repo and create a pull request. Don't forget to give the project a star! Thanks again!

Fork the Project

Create your Feature Branch (git checkout -b feature/AmazingFeature)

Commit your Changes (git commit -m 'Add some AmazingFeature')

Push to the Branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
Distributed under the MIT License. See LICENSE for more information.