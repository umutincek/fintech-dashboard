# 🚀 Fintech Client Dashboard

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Ant-Design](https://img.shields.io/badge/-AntDesign-%230170FE?style=for-the-badge&logo=ant-design&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)

> A modern, scalable Fintech Administration Panel developed with enterprise standards.

This project was developed as a "Frontend Case Study"; built upon **Clean Architecture**, **Reusable Component Pattern**, and **Strict Type Safety** principles. It includes simulations for customer management, wallet transactions, and financial operations.

---

## 🌟 Key Features

### 🏗 Architecture & Engineering
- **Feature-Based Architecture:** The folder structure is separated by features to support scalability.
- **Generic Components:** 100% configurable components such as `GenericTable`, `FilterCard`, and `ActionMenu` to prevent code repetition.
- **Service Layer Pattern:** The UI and Data layers are completely separated; centralized error and request management is provided via Axios Interceptors.
- **Robust Type System:** End-to-end type safety with TypeScript (including API Request/Response models).

### ⚡ Functional Capabilities
- **🔐 Authentication:** Secure session management and Protected Route structure with Firebase.
- **🌍 Internationalization (i18n):** Dynamic language switching (TR/EN) and automatic browser language detection.
- **🌓 Dark/Light Mode:** Theme support integrated with the Ant Design Token system.
- **📱 Responsive Design:** A seamless experience from mobile to desktop using Drawer and Grid structures.
- **🛡️ Global Error Handling:** Error Boundary and automatic "Retry Logic" at the API level (retrying on network errors).
- **✅ Form Validation:** Schema-based, strong validations using `React Hook Form` and `Zod`.

---

## 🛠 Tech Stack

| Area | Technology / Library | Purpose |
| :--- | :--- | :--- |
| **Core** | React 18, TypeScript, Vite | Core application framework |
| **UI Framework** | Ant Design 5 | Enterprise UI components |
| **State & Auth** | Context API, Firebase Auth | Global state and authentication |
| **Data Fetching** | Axios, Axios-Retry | HTTP requests and fault tolerance |
| **Forms** | React Hook Form, Zod | Form management and validation |
| **Masking** | React Phone Input 2, React Number Format | Phone and currency formatting |
| **Testing** | Vitest, React Testing Library | Unit and Component tests |
| **Deployment** | Docker, Nginx | Containerization and Server |

---

## 📂 Project Structure

```bash
src/
├── assets/             # Static files
├── components/         
│   ├── common/         # Generic components (FilterCard, GenericTable etc.)
│   └── layout/         # Layout skeleton (Sidebar, Header)
├── config/             # Firebase, i18n configurations
├── context/            # Auth and Theme Context structures
├── hooks/              # Custom Hooks
├── locales/            # Translation files (JSON)
├── pages/              # Page components (Modular structure)
├── routes/             # Router and Guard definitions
├── services/           # API service layer
├── types/              # TypeScript interfaces
└── utils/              # Helper functions (Formatters etc.)

---

## 🚀 Installation and Setup

Follow the steps below to run the project locally.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/umutincek/fintech-dashboard.git
cd fintech-dashboard

### 2. Install Dependencies
```bash
npm install

### 3. Configure Environment Variables (.env)
Create a `.env` file in the root directory and enter the following values:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_BASE_URL=https://frontend-case-study.onrender.com

### 4. Start the Development Server
```bash
npm run dev
The application will run at `http://localhost:5173`.

---

## 🧪 Running Tests

Vitest is used to test the stability of the project.

```bash
# Run all tests
npm run test

# Watch tests with UI interface
npm run test:ui

---

## 🐳 Production Build with Docker

This project is ready to run on Coolify or any Docker-based platform. It uses a multi-stage build structure.

```bash
# Build the Docker image
docker build -t fintech-dashboard .

# Start the container (on port 80)
docker run -p 80:80 fintech-dashboard

---

## 👨‍💻 Developer Notes

This project was developed adhering to the **"Separation of Concerns"** principle. UI components are stripped of Business Logic, and data access is completely abstracted through the Service layer. UX details such as phone number masking and currency formatting have been added to maximize user experience.

---

*Developed with ❤️ using React & TypeScript*