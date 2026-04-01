

# SBTS ICBM Project 4: The Gatekeeper’s Protocol
### *Mastering Authentication with Pure Node.js*

## 🏰 Introduction
In the digital world, we are moving from being regular users of the internet to becoming **Gatekeepers**. 

To understand this project, imagine a **Park** (our application) and the **Park Gatekeepers** (our Authentication system). Authentication is the process of the gatekeeper asking: *“Who are you, and how can you prove it?”* If you have the right ID card, the drawbridge lowers and you are granted entry.

---

## 🛡️ Part 1: Authentication Research

### 1. Password-Based Authentication (**The Secret Word**)
* **Analogy:** A secret word only you and the gatekeeper know.
* **Use Case:** Standard applications (Email, Social Media).
* **Mechanism:** You give the gatekeeper your name and secret word. The guard checks his book; if it matches, you're in.
* **Security:** To prevent theft of the "Gatekeeper's Book," we **Hash** (scramble) the words into gibberish so they cannot be read by intruders.


### 2. Multi-Factor Authentication (**The Walkie-Talkie**)
* **Analogy:** You provide what you *know* (password), then provide what you *have* to confirm it.
* **Use Case:** High-security systems (Bank accounts, Crypto wallets).
* **Mechanism:** After the password, the guard sends a code to your "Walkie-Talkie" (phone). You must show this second proof to enter.

### 3. Token-Based Authentication (**The Wristband**)
* **Analogy:** A special wristband that lets you access multiple rides without showing your ID every time.
* **Use Case:** Modern Web Apps (Stateless).
* **Mechanism:** Show your ID once, get a signed **Wristband (Token)**, and show it at every gate.

### 4. Session-Based Authentication (**The Ticket Stub**)
* **Analogy:** The system keeps a live list of current visitors.
* **Use Case:** Traditional server-side websites.
* **Mechanism:** You are given a **Session ID**. If you leave and come back, the guard checks your ID against the "Active Visitors" list.


### 5. OAuth: Third-Party Auth (**The Golden Card**)
* **Analogy:** Using a key from a neighboring park to enter this one.
* **Use Case:** "Sign in with Google/Facebook" options.
* **Mechanism:** You tell the gatekeeper you have a key from a trusted neighbor. The neighbor confirms your identity and issues a **Golden Card**. You show this card to enter without ever giving the new park your private ID details.

### 6. API Key Authentication (**The VIP Pass**)
* **Analogy:** A long, secret string given to a **Machine**, not a person.
* **Use Case:** System-to-system communication (Robots).
* **Mechanism:** The system puts its **VIP Pass** in the header of its message; the guard sees it and allows the data to pass.

---

## 📊 Summary Table

| Method | Analogy | Targeted User | Main Benefit |
| :--- | :--- | :--- | :--- |
| **Password** | Secret Word | Humans | Simple & Traditional |
| **MFA** | Password + Phone | High-Security | Extremely hard to breach |
| **Token (JWT)** | Wristband | Modern Web Apps | Fast & Scalable (Stateless) |
| **Session** | Ticket Stub | Small Websites | Easy to manage (Stateful) |
| **OAuth** | Golden Key Card | Third-party Login | No new passwords required |
| **API Key** | VIP Pass | Robots / Tools | High-speed machine access |

---

## 🎯 Bonus: Developer Insights

### **What is Swagger (OpenAPI)?**
Swagger is the **Instruction Manual** for our gatekeepers. It creates a standardized "Menu" for the API so other developers know exactly which keys work for which doors without needing to read the internal source code.

### **What problem is the React-Node Framework solving?**
It solves the **"Laggy Experience"** problem. By separating the **Brain** (Node/API) from the **Face** (React), the application feels like a fast mobile app. The "Face" only updates the specific parts of the screen that change, while the "Brain" handles data in the background.

---

## 💡 Conclusion
By researching these seven core authentication pillars, we establish a foundation for building secure, scalable systems. Understanding the trade-offs between **Stateful** and **Stateless** architecture allows us to choose the right tool for the specific security needs of the users, ensuring data integrity across both web and mobile platforms.

---
**Built with ❤️ by Mishael Johnson**