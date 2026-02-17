# 🔗 DzLinks

**DzLinks** is a modern, open-source alternative to Linktree, built to help you share all your important links in one beautiful page.
Designed with performance and aesthetics in mind, it provides a premium "Link in Bio" experience.

![DzLinks Banner](https://via.placeholder.com/1200x600/4f46e5/ffffff?text=DzLinks+Project+Preview)

## ✨ Features

- **🔐 Secure Authentication**: Complete Register & Login system with encrypted passwords (`scrypt`).
- **🎨 Modern Dashboard**: Manage your links with an intuitive interface, featuring glassmorphism design.
- **📱 Live Preview**: clear mobile preview of your public profile directly from your dashboard.
- **🌍 Public Profile**: A stunning, responsive public page (`/u/:id`) with vibrant gradients to showcase your links.
- **⚡ Reactive UI**: Built with **React** and **Inertia.js** for a generic Single Page Application feel without the complexity.
- **🛡️ Robust Security**: CSRF protection, secure sessions, and input validation with VineJS.
- **🧪 Tested**: Functional tests included using Japa Runner.

## 🛠 Tech Stack

- **Backend**: [AdonisJS 6](https://adonisjs.com/) (Node.js)
- **Frontend**: [React 19](https://react.dev/)
- **Glue**: [Inertia.js](https://inertiajs.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Database**: SQLite (via [Lucid ORM](https://lucid.adonisjs.com/))
- **Validation**: [VineJS](https://vinejs.com/)
- **Testing**: [Japa](https://japa.dev/)

## 🏁 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

- Node.js (v18 or later)
- npm or pnpm

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/AhmedBelaiboud24/DzLinks.git
    cd DzLinks
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment**
    Copy the example environment file:
    ```bash
    cp .env.example .env
    ```
    *Note: The default configuration uses SQLite, which requires no extra setup.*

4.  **Generate App Key**
    ```bash
    node ace generate:key
    ```

5.  **Run Migrations**
    Create the database tables:
    ```bash
    node ace migration:run
    ```

6.  **Start the Development Server**
    ```bash
    npm run dev
    ```

    Visit `http://localhost:3333` in your browser.

## 📸 Screenshots

| Registration | Dashboard | Public Profile |
|:---:|:---:|:---:|
| Modern gradient signup page | Link management with live preview | Beautiful landing page for your links |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
