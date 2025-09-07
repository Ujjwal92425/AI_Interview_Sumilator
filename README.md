MockAi(AI_Interview_Sumilator)

MockAi(AI_Interview_Sumilator) is an AI-powered Interview Preparation Platform that provides users with a real interview-like environment. It includes a draggable webcam preview, coding/answering space, cheat prevention, and AI-based evaluation.

1> Folder Structure
<img width="955" height="566" alt="image" src="https://github.com/user-attachments/assets/cf128582-8986-4ba0-bc83-251cec135331" />


--------------------------------------------------------------------


2> Installation & Running ⚙

🔹 1. Clone the repo
git clone https://github.com/Ujjwal92425/AI_Interview_Sumilator.git


🔹 2. Install dependencies

For backend:

cd backend
npm install


For frontend:

cd ../frontend
npm install

----------------------------------------------------

🔹 3. Setup Environment Variables

Create a .env file inside backend/ with:

PORT=5000

MONGO_URI=your_mongo_connection_string

JWT_SECRET=your_secret_key
			
OPENAI_API_KEY=your_openai_api_key				

--------------------------------------------------

For frontend/ (if API base URL needed):

REACT_APP_API_URL=http://localhost:5000

🔹 4. Run the project

Start backend:

cd backend
npm run dev


Start frontend:

cd ../frontend
npm start


Your app will now run at:

Frontend → http://localhost:3000

Backend → http://localhost:5000

-----------------------------------------------------------------------


3> Workflow

User Login/Register → JWT authentication.

Question Display → AI/Predefined questions shown with notepad-like editor.

Answer Recording → Text 

AI Evaluation → OpenAI API evaluates answer.

Results & Feedback → User receives score + improvement areas.

-----------------------------------------------------------------------------

4> Technologies Used
🔹 Frontend

React.js (UI library)

Zustand (state management)

TailwindCSS + Shadcn UI (styling & components)

Framer Motion (animations)

🔹 Backend

Node.js + Express.js (API framework)

MongoDB + Mongoose (database & schema modeling)

JWT (authentication)

OpenAI API (AI question generation & evaluation)


-----------------------------------------------------------------------

5> Usage

Students can practice mock interviews.

Admin can manage question banks & monitor performance.

AI provides real-time evaluation with feedback.

---------------------------------------------------------------------------

6> Made By

Ujjwal Kumar
Full Stack Developer  | MERN | AI Integration

----------------------------------------------------------------------------
