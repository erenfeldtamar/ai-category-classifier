# AI Category Classifier

מערכת לסיווג טקסט לקטגוריות (Invoice, Receipt, Contract, Resume, Other) בעזרת Google Gemini API.

## מבנה הפרויקט
- `backend/` — Express + TypeScript + Prisma + Google Generative AI SDK
- `frontend/` — React + Vite + TypeScript

## הרצה עם Docker

Postgres רץ מקומית כ-container בתוך docker-compose — אין צורך בשירות חיצוני.

### 1. הגדרת משתני סביבה
ערוך את `backend/.env` (כבר נוצר עם ברירת מחדל תקינה ל-DB המקומי, רק להחליף את מפתח ה-API):
```
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/category_classifier"
GEMINI_API_KEY="..."
PORT=4000
```
מפתח חינמי אפשר ליצור ב-[aistudio.google.com/apikey](https://aistudio.google.com/apikey) (Get API Key), ללא כרטיס אשראי.

### 2. יצירת טבלת ה-DB (פעם אחת, דרך container זמני — אין צורך ב-Node.js מקומי)
```
docker compose run --rm backend npx prisma migrate dev --name init
```

### 3. הרצת המערכת
מהתיקייה הראשית:
```
docker compose up --build
```
- Frontend: http://localhost:5173
- Backend: http://localhost:4000
