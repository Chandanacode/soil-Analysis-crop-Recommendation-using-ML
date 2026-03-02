# How to run (local)

## Backend
1. Create and activate a Python virtualenv
   bash
   python -m venv venv
   source venv/bin/activate     # on mac/linux
   venv\\Scripts\\activate    # on windows
   
2. Install dependencies
   bash
   pip install -r requirements.txt
   
3. Add backend/.env with OPENWEATHER_KEY and optionally OpenAI key
4. Train model (place Crop_recommendation.csv in backend/)
   bash
   python train_model.py
   
   This creates model.pkl.
5. Run FastAPI
   bash
   uvicorn main:app --reload --port 8000
   

## Frontend
1. From frontend/ install modules
   bash
   npm install
   
2. Start dev server
   bash
   npm run dev
   
3. Open http://localhost:5173

Notes:
- Ensure backend runs on port 8000 and CORS origins allowed (configured in main.py)
- To enable the Chatbot with real AI, implement a backend endpoint that calls OpenAI ChatCompletion and returns replies to the frontend.