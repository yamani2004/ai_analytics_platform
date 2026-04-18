# 📊 AI Data Analyst Dashboard

An AI-powered web application that allows users to analyze data using **natural language queries**. Upload your dataset, ask questions like *"Show sales trend"* or *"Top products"*, and get instant insights with visualizations.

---

## 🚀 Features

* 📁 Upload CSV datasets
* 💬 Ask questions in plain English
* 🤖 AI-powered query understanding
* 📊 Dynamic charts (Bar, Line, Pie)
* 📈 Automated insights & summaries
* ⚡ Fast and interactive dashboard

---

## 🧠 How It Works

1. User uploads a CSV file
2. Backend processes and parses the data
3. User enters a query (e.g., *"Top 5 products by revenue"*)
4. AI converts the query into structured logic
5. Backend executes the logic on dataset
6. Results are displayed as:

   * Charts
   * Summary insights

---

## 🔥 Example Queries

* Show monthly sales trend
* Top 5 products by revenue
* Which region has highest sales?
* Average order value

---

## 🛠️ Tech Stack

### Frontend

* React.js / Next.js
* Tailwind CSS
* Recharts / Chart.js

### Backend

* Node.js
* Express.js

### AI Layer

* OpenAI API / Gemini API

### Data Processing

* PapaParse (JS) / Pandas (Python microservice)

### Database (Optional)

* MongoDB / PostgreSQL

### Deployment

* Vercel (Frontend)
* Render / Railway (Backend)

---

## 📂 Project Structure

```
project/
│
├── frontend/          # Frontend (React/Next.js)
├── backend/          # Backend (Node.js)
├── .env             # Environment variables (ignored)
├── .env.example     # Sample env file
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```
git clone https://github.com/your-username/ai-analytics-dashboard.git
cd ai-analytics-dashboard
```

### 2. Install dependencies

```
npm install
```

### 3. Setup environment variables

Create a `.env` file:

```
OPENAI_API_KEY=your_api_key
PORT=5000
DATABASE_URL=your_db_url
```

### 4. Run the project

```
npm run dev
```

---

## 🌐 Deployment

### Frontend

* Deploy on **Vercel**

### Backend

* Deploy on **Render / Railway**

### ⚠️ Important

* Do NOT upload `.env` to GitHub
* Add environment variables manually in deployment platforms

---

## 📊 Use Cases

* Business analytics
* Sales dashboards
* Marketing insights
* Startup data tools
* Finance reporting

---

## 🏭 Industry Relevance

* Combines **AI + Data Visualization + Full Stack**
* Similar to tools like:

  * Power BI
  * Tableau
  * AI-driven analytics tools

👉 High-demand skillset in modern tech industry

---

## ⭐ Future Improvements

* 🔐 Authentication (JWT / Clerk)
* 📁 Multiple dataset support
* 💾 Save dashboards
* 📤 Export to PDF / Excel
* 👥 Role-based access

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Sohaib Yamani**

---

## 💡 Final Note

This project demonstrates:

* AI integration in real-world apps
* Data processing pipelines
* Interactive dashboards

🚀 Can be extended into a full SaaS product.
