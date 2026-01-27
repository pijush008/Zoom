# Zoom Clone
## A MERN-based real-time video conferencing and collaboration platform


A full-stack video conferencing application inspired by modern meeting platforms like Zoom.
This web-based application enables users to create and join video meetings, communicate via real-time audio/video, chat with participants, and collaborate seamlessly — built to replicate the core workflow of professional video conferencing tools.Users can authenticate securely, create meeting rooms, join via unique meeting IDs, toggle audio/video, and interact in real time through a clean and responsive interface.

- Built for learning, scalability, and real-time system design


## Features

- Secure user authentication and authorization
- Create and join meetings using unique meeting IDs
- Real-time video and audio streaming
- Live text chat during meetings
- Mute/unmute audio and enable/disable video
- Join/leave meeting controls with participant tracking
- Responsive UI optimized for desktop and mobile devices
- RESTful APIs for scalable backend communication


##  Built With
### Frontend 
- React.js (v19) – component-based library for building interactive user interfaces
- Vite – fast frontend tooling and development server
- Material UI (MUI) – modern and responsive React UI components
- Emotion – CSS-in-JS styling solution for MUI
- Styled Components – component-level styling
- React Router DOM – client-side routing for seamless navigation
- Axios – promise-based HTTP client for API communication
- Socket.IO Client – real-time communication with the backend

### Backend

- Node.js – event-driven JavaScript runtime
- Express.js (v5) – fast and minimalist backend framework
- Socket.IO – real-time, bidirectional communication for live meetings and chat
- MongoDB – NoSQL database for scalable data storage
- Mongoose – MongoDB object modeling for Node.js
- Bcrypt – secure password hashing
- Crypto – secure meeting ID and token generation
- HTTP & HTTP-Status – standardized HTTP responses
- CORS – cross-origin resource sharing
- Dotenv – environment variable management
- Nodemon – automatic server restart during development


##  Screenshots

![Login Page](screenshots/login.png)

![Portfolio](screenshots/home.png)

![Dashboard](screenshots/dashboard.png)

![Dashboard](screenshots/database.png)


## Installation

Install the dependencies and devDependencies.

```sh
npm i
```

Run the commands ...

```sh
cd frontend
npm run dev 
```

Open new terminal and type - 
```sh
cd backend
npm start 
```



