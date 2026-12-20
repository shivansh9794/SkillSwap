# SkillSwap – Learn, Teach & Grow Together 🚀

SkillSwap is a skill-exchange platform that connects people who want to learn new skills with people who are willing to teach them. Users can share their knowledge, discover other people's skills, send learning requests, and build a community where everyone can learn from each other.

Instead of paying for courses, SkillSwap encourages collaborative learning through skill exchange.

## ✨ Features

- **User Authentication:** Secure user registration and login.
- **User Profiles:** Create and manage personal profiles.
- **Discover Skills:** Explore users and the skills they offer.
- **Skill Exchange:** Send requests to users for learning specific skills.
- **Custom Skill Requests:** Select the skill you want to learn and send a personalized message.
- **Reviews & Ratings:** View user ratings and reviews.
- **Profile Pictures:** Upload and display profile images.
- **Responsive UI:** Clean and user-friendly interface.
- **Real-time Communication Foundation:** Socket.IO integration for real-time functionality.

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Tailwind CSS
- Axios
- Socket.IO Client
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Socket.IO
- Cloudinary
- Multer

## 📂 Project Structure

```text
SkillSwap/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── assets/
│   │
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shivansh9794/SkillSwap.git
```

Navigate to the project folder:

```bash
cd SkillSwap
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure your environment variables according to your backend configuration.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔄 How SkillSwap Works

1. Register or log in to your account.
2. Create your profile and add the skills you can teach.
3. Visit the Discover Skills page.
4. Explore other users and their offered skills.
5. Click on Request Skill.
6. Select the skill you want to learn.
7. Write a personalized message and send your request.
8. Explore user reviews and ratings.

## 🎯 Project Objective

The main objective of SkillSwap is to create a collaborative learning environment where people can exchange knowledge and develop new abilities.

It aims to make learning more accessible, interactive, and community-driven.

## 🔮 Future Enhancements

- Video calling for online learning sessions.
- Advanced search and skill filters.
- Notifications for incoming skill requests.
- Request acceptance and rejection management.
- Learning progress tracking.
- Chat system between learners and teachers.
- More advanced user rating and feedback system.

## 👨‍💻 Developer

**Shivansh Mishra**

GitHub: https://github.com/shivansh9794

## 📄 License

This project is developed for educational and learning purposes.

---

⭐ If you like this project, consider giving it a star on GitHub!

**SkillSwap – Share Your Skills, Learn Something New!**
