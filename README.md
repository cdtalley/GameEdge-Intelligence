# GameEdge Intelligence - Sports Betting Analytics Platform

GameEdge Intelligence is a sports betting analytics platform that turns customer feedback and betting activity into sentiment scores, RFM segments, and churn risk signals operators can act on. A BERT-based sentiment engine (with a classical ML fallback) and a customer segmentation pipeline feed a FastAPI backend; a Next.js dashboard surfaces the results for monitoring and exploration. Configuration loads from environment variables; datasets are pulled or synthesized through the data pipeline rather than shipped in the repo.

## Features

- **Sentiment Analysis Engine**: Multi-model approach with BERT-based transformers and traditional ML fallback
- **Customer Segmentation System**: RFM analysis, clustering algorithms, churn prediction
- **Analytics Dashboard**: Sentiment trends, customer behavior, and business metrics via the API
- **ML pipeline**: Training hooks, feature engineering, and model status endpoints
- **Modern UI/UX**: Dark theme with sports betting aesthetic, responsive design
- **Deployment**: Docker Compose services and environment-based configuration

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Radix UI primitives
- **Backend**: Python FastAPI with async capabilities
- **ML/Data**: scikit-learn, transformers (Hugging Face), pandas, numpy
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Visualization**: Recharts, D3.js
- **Caching**: Redis (via Docker Compose)
- **Deployment**: Docker containers, environment configs

## Dataset Sources

External datasets the data pipeline can download and transform (not bundled in this repository):

- **Sentiment140** (~1.6M pre-labeled tweets) for sentiment training
- **Online Retail II UCI** (~525k transaction records) for customer behavior modeling
- **Beat The Bookie football odds** (~500k sports matches) for odds-oriented transforms

Synthetic records can also be generated locally for development (default CLI path uses a configurable user count).

## Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- Docker and Docker Compose
- PostgreSQL (or use the Compose `postgres` service)

### 1. Clone and Setup
```bash
git clone https://github.com/cdtalley/GameEdge-Intelligence.git
cd GameEdge-Intelligence
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Database Setup
```bash
# Using Docker
docker-compose up -d postgres
```

### 5. Environment Configuration
```bash
# Copy and configure environment files
cp backend/env.example backend/.env
cp frontend/env.example frontend/.env
```

### 6. Data Pipeline Setup (Optional)
```bash
# Install Kaggle CLI for dataset downloads
pip install kaggle

# Check pipeline status
python scripts/manage_data_pipeline.py status

# Generate synthetic data for testing
python scripts/manage_data_pipeline.py synthetic --num-users 1000

# Download and transform real datasets (requires Kaggle token)
python scripts/manage_data_pipeline.py run-all --kaggle-token "username:key"
```

### 7. Run Development Servers
```bash
# Backend (from backend directory)
uvicorn main:app --reload

# Frontend (from frontend directory)
npm run dev
```

## Project Structure

```
gameedge-intelligence/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── core/           # Core configuration
│   │   ├── models/         # Database models
│   │   └── ml/             # ML models and pipelines
│   ├── requirements.txt
│   └── main.py
├── frontend/                # Next.js frontend
│   ├── app/                # App Router pages and components
│   └── package.json
├── docker-compose.yml       # Development environment
├── quick-start.sh           # Environment setup helper
├── stop-services.sh         # Service shutdown helper
├── scripts/                 # Management scripts
│   ├── manage_data_pipeline.py  # Data pipeline CLI
│   ├── test_data_pipeline.py    # Pipeline testing
│   └── demo_data_pipeline.py    # Pipeline demo
├── tests/                   # Settings / CI tests
├── .github/                 # CI/CD workflows
└── docs/                    # Documentation
```

## Development

### Backend Development
- FastAPI with automatic API documentation
- SQLAlchemy ORM with PostgreSQL
- Async processing for ML operations
- pytest test suite (`tests/test_settings.py` covered in CI)

### Frontend Development
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Radix UI primitives for accessible controls

### ML Pipeline
- Data preprocessing via the data pipeline modules
- Model training and validation hooks in `backend/app/ml`
- Inference through the sentiment and customer APIs

## API Endpoints

### Core APIs
- `POST /api/v1/sentiment/analyze` - Analyze text sentiment
- `GET /api/v1/customers/segments` - Get customer segments
- `POST /api/v1/customers/segments` - Create a new segment
- `GET /api/v1/customers/churn/predictions` - Churn predictions
- `GET /api/v1/analytics/dashboard` - Dashboard metrics

### Data Pipeline APIs
- `GET /api/v1/data-pipeline/pipeline/status` - Check pipeline status
- `POST /api/v1/data-pipeline/pipeline/run` - Run full data pipeline
- `POST /api/v1/data-pipeline/pipeline/synthetic` - Generate synthetic data
- `POST /api/v1/data-pipeline/pipeline/transform/{dataset}` - Transform specific dataset
- `GET /api/v1/data-pipeline/pipeline/info` - Get pipeline information

Interactive docs are available at `/docs` when the API is running.

## Testing

```bash
# Settings / config tests (matches CI)
python -m pytest tests/test_settings.py -q

# Broader backend suite (when additional tests are present)
cd backend
pytest
```

## Deployment

### Docker Compose
```bash
docker-compose up -d
```

### Environment Variables
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `ML_MODEL_PATH` - Path to trained ML models
- `REDIS_URL` - Redis connection for caching

## Documentation

- [Project Overview](./docs/PROJECT_OVERVIEW.md)
- [Data Pipeline Guide](./docs/DATA_PIPELINE.md)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the documentation under `docs/`

---

**GameEdge Intelligence** — sports betting analytics via sentiment analysis and customer intelligence.
