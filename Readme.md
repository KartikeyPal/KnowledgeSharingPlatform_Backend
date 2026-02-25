1. Approach
    -> The backend is build using Node.js and Express.js 
    Request Flow
    Client(react) --> Routes --> Controller --> services --> Mysql(Database)
                                                    |
                                                    v
                                             Google Gemini Api

    * Key Components
    -> Routes are handling endpoints definitions
    -> Controllers manages requrest logic
    -> Servies isolate A.I. functionality
    -> Middlewares are handling authentication
    -> MySQL stores users and articles

    AI integration is abstracted into a service layer to ensure separation so in future if we want to implement any other api we can easily do that


    * Folder Structure
            ├── config/
            │   └── database.js
            │
            ├── controllers/
            │   ├── Auth.js
            │   ├── Article.js
            │   └── AiController.js
            │
            ├── middleware/
            │   └── AuthMiddleware.js
            │
            ├── routes/
            │   ├── authRoutes.js
            │   └── articleRoutes.js
            │
            ├── services/
            │   └── googleAiService.js
            │
            └── server.js
            

    * Key Design Decisions
    -> JWT based Authentication
    -> Parameterized SQL queries to prevent injection
    -> Ownership validation before article update/delete
    -> Separate AI endpoints from CRUD endpoints
    -> Structured prompt format to ensure predictable AI output
    -> Route ordering adjusted to avoid dynamic route conflicts


2. AI Usage (Mandatory Section)
    AI tools you used ChatGPT, AntiGravity

    * Ai Helped
    -> writing CSS for the frontend and giving UI idead
    -> SQL Queries:
            Converted unsafe string interpolation into parameterized queries
            Debugged malformed dynamic SQL 
    
    -> debuggin while i was implementing ai in my project 
    
    * What Was Reviewed or Corrected Manually
    -> Fixed missing await causing 
    -> Resolved route ordering bug
    -> Refined AI prompts to eliminate verbose responses
    -> Added defensive input validation
    -> Ensured secure query placeholders
    -> AI suggestions were reviewed and optimized manually before integration.

3. Setup Instructions

    Prerequisites
    -> Node.js (v18+)
    -> MySQL Server
    -> Google Gemini API key

    * Environment Variables

        Create .env:

        PORT=5000
        DB_HOST=localhost
        DB_USER=root
        DB_PASSWORD=your_password
        DB_NAME=knowledge_platform
        JWT_SECRET=your_secret_key
        GEMINI_API_KEY=your_gemini_api_key

    * Installation
        npm install
        npm start