

\# My CV Website



A personal portfolio and CV website with an AI-powered chatbot.



\## Project Structure



\- `frontend/` – React, TypeScript, Vite and Tailwind CSS

\- `backend/` – Express, TypeScript and Gemini AI integration

\- `shared/cv-data.json` – Personal CV information shared between frontend and backend

\- `backend/src/data/extended-bio.md` – Additional information used by the AI assistant

\- `render.yaml` – Render deployment configuration



\## Personal Information



Update `shared/cv-data.json` with your own:

\- About information

\- Education

\- Experience

\- Projects

\- Skills

\- Contact details



Also update `backend/src/data/extended-bio.md` with additional information about your background and projects.



\## Local Development



\### Requirements



\- Node.js

\- npm



\### Backend Setup



Open a terminal:



```bash

cd backend

npm install

```



Copy `.env.example` to `.env` and add your Gemini API key:



```env

GEMINI\_API\_KEY=your\_api\_key\_here

```



Start the backend:



```bash

npm run dev

```



\### Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



The frontend runs locally using Vite. API requests are proxied to the backend.



\## Deployment



This project is configured for deployment on Render using `render.yaml`.



1\. Push the project to a GitHub repository.

2\. Open Render and select \*\*New Blueprint\*\*.

3\. Connect your GitHub repository.

4\. Render will read `render.yaml` and configure the services.

5\. Add `GEMINI\_API\_KEY` to the backend environment variables.

6\. Set `ALLOWED\_ORIGIN` to the deployed frontend URL.

7\. Set `VITE\_API\_URL` to the backend URL followed by `/api`.

8\. Deploy both services.



\## Security



\- Never commit `.env` files or API keys to GitHub.

\- Keep API keys in environment variables.

\- The Gemini API key must only be used by the backend.



