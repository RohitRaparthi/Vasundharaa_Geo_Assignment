# 🚀 React Developer Intern Assignment  
**Vasundharaa Geo Technologies Pvt. Ltd.**

This project is a single-page React application built as part of the **React Developer Intern assignment**.  
It demonstrates strong fundamentals in **React state management, side-effects, form handling, UI synchronization, and component modularity**, using **CSS** for styling.

---

## 📌 Tech Stack

- **React**
- **Node.js** ≥ 18
- **JavaScript (ES6+)**
- **CSS**
- **Browser LocalStorage API**

---

## ⚙️ Steps to Run the Project Locally

### 1️⃣ Prerequisites
- Node.js version **18.x or higher**
- npm or yarn

### 2️⃣ Installation
```bash
npm install
npm start
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.js
│   │   ├── TodoItem.js
│   │   └── TodoFilters.js
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
│   
├── App.js
├── main.js
└── index.css
```

## 📝 Features Implemented

### ✅ Task 1 – Enhanced Todo App
- Add, delete, and complete tasks  
- Task priority (Low / Medium / High)  
- Filter tasks (All / Active / Completed)  
- Persistent storage using `localStorage`  
- Clean, responsive UI with proper spacing  

---

### ✅ Task 2 – Form Handling & Validation
- Controlled inputs (Name, Email, ID, Password)  
- Show / Hide password toggle  
- Inline validation with error messages  
- Valid email format check  
- Displays submitted data  
- Clears form after successful submission  

---

### ✅ Task 3 – Dynamic Multi-Input Progress Bar
- Three numeric inputs (0–100)  
- Single progress bar split into **three colored segments**  
- Each input controls its segment width  
- Remaining unused percentage displayed as neutral space  
- Real-time UI updates with animation  
- Input value clamping to prevent invalid values  

---

### ✅ Task 4 – Advanced Countdown Timer
- Configurable start time (seconds)  
- Default value: **10 seconds**  
- Start / Pause / Resume / Reset controls  
- Millisecond-level countdown  
- Status display (Idle, Running, Paused, Completed)  
- Prevents multiple timers  
- Timer state persists on page refresh  
- **“Time’s up!”** message on completion  

---

### ✅ Task 5 – Live Search with Highlighting
- Case-insensitive live search  
- Highlights matching text in results  
- Supports multiple matches in a single string  
- Displays count of matching results  
- Shows **“No matches found”** message when applicable  

---

## 🧠 Key Concepts Demonstrated
- React Hooks (`useState`, `useEffect`, `useRef`)  
- Controlled components & validation  
- Side-effect handling  
- LocalStorage persistence  
- Component reusability and modular design  
- Clean UI state synchronization  

---

## 👤 Author

**Rohit Raparthi**  
📧 [rohit.raparthi2003@gmail.com](mailto:rohit.raparthi2003@gmail.com)  
💼 [LinkedIn](https://www.linkedin.com/in/rohit-raparthi/) / [GitHub](https://github.com/RohitRaparthi/)