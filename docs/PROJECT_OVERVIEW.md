# GameEdge Intelligence - Project Overview

## 🎯 Project Summary

**GameEdge Intelligence** is a comprehensive sports betting analytics platform that combines advanced machine learning capabilities with enterprise-grade software engineering. The platform provides sentiment analysis, customer segmentation, and real-time business intelligence for sports betting operations.

## 🏗️ Architecture Overview

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   Database      │
│   (Next.js 14)  │◄──►│   (FastAPI)     │◄──►│   (PostgreSQL)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Dashboard     │    │   ML Pipeline   │    │   Redis Cache   │
│   (Next.js)     │    │   (scikit-learn)│    │   (Session/Cache)│
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Technology Stack

#### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives + custom components
- **Charts**: Recharts + D3.js for advanced visualizations
- **State Management**: Zustand + React Query
- **Animations**: Framer Motion

#### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL with SQLAlchemy ORM
- **Caching**: Redis
- **Authentication**: JWT tokens
- **API Documentation**: Automatic OpenAPI/Swagger
- **Async Processing**: FastAPI async endpoints and background tasks

#### Machine Learning
- **Sentiment Analysis**: BERT-based transformers + traditional ML fallback
- **Customer Segmentation**: RFM analysis, K-means clustering, DBSCAN
- **Churn Prediction**: Random Forest classifiers
- **Libraries**: scikit-learn, transformers (Hugging Face), pandas, numpy

#### Infrastructure
- **Containerization**: Docker + Docker Compose
- **CI/CD**: GitHub Actions (settings/config tests)
- **Deployment**: Docker Compose with health checks

## 🚀 Core Features

### 1. Sentiment Analysis Engine
- **Multi-model Approach**: BERT transformers + traditional ML fallback
- **Sports Betting Context**: Domain-specific language processing
- **Aspect-based Analysis**: Sentiment scores for different service aspects
- **Real-time Processing**: Live sentiment monitoring
- **Confidence Scoring**: Model reliability indicators

**Technical Implementation**:
```python
class SentimentAnalyzer:
    def __init__(self):
        self.transformer_pipeline = None  # BERT-based
        self.fallback_pipeline = None     # TF-IDF + Logistic Regression
        self.aspect_extractor = None      # Keyword-based aspect detection
    
    def analyze_sentiment(self, text: str) -> Dict[str, Any]:
        # Try transformer first, fallback to traditional ML
        # Extract sports betting specific aspects
        # Return comprehensive sentiment analysis
```

### 2. Customer Segmentation System
- **RFM Analysis**: Recency, Frequency, Monetary scoring
- **Clustering Algorithms**: K-means, DBSCAN with optimal parameter selection
- **Behavioral Patterns**: Betting preferences, risk tolerance, engagement levels
- **Churn Prediction**: Machine learning models for customer retention
- **Dynamic Segmentation**: Auto-updating customer groups

**Technical Implementation**:
```python
class CustomerSegmentationEngine:
    def calculate_rfm_scores(self, users_data: pd.DataFrame) -> pd.DataFrame:
        # Calculate recency (days since last activity)
        # Calculate frequency (betting activity count)
        # Calculate monetary (lifetime value)
        # Assign RFM segments (1-5 scale)
    
    def perform_clustering(self, users_data: pd.DataFrame, method: str) -> pd.DataFrame:
        # Feature engineering for clustering
        # Optimal cluster number selection
        # Cluster assignment and validation
```

### 3. Real-time Analytics Dashboard
- **Live Metrics**: Real-time user activity, betting volume, revenue
- **Interactive Charts**: Sentiment trends, customer behavior, performance metrics
- **Responsive Design**: Mobile-first approach with dark theme
- **Performance Optimization**: Virtualized lists, lazy loading, caching

**Frontend Implementation**:
```typescript
export default function DashboardPage() {
  const [data, setData] = useState(mockDashboardData)
  
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Key Metrics Grid */}
      {/* Sentiment Analysis Charts */}
      {/* Top Sports Performance */}
      {/* Recent Activity Feed */}
    </div>
  )
}
```

### 4. Advanced ML Pipeline
- **Automated Training**: Scheduled model retraining with new data
- **Feature Engineering**: Automated RFM calculations, behavioral metrics
- **Model Validation**: Performance monitoring and drift detection
- **A/B Testing**: Model comparison and selection

## 📊 Dataset Scale & Implementation

### Available Datasets (Kaggle)
1. **Sentiment140**: 1.6M pre-labeled tweets for sentiment training
2. **Online Retail II**: 525K+ transaction records for customer behavior
3. **Beat The Bookie**: 500K+ sports matches with comprehensive odds

### Data Integration Strategy
```python
# Synthetic customer database generation (see DataPipeline.generate_synthetic_data)
def generate_synthetic_customers(num_users: int = 1000):
    # Transform retail patterns → sports betting behavior
    # Create user, bet, and interaction records for local development
```

## 🔧 Technical Implementation Details

### Database Schema Design
```sql
-- Core tables with comprehensive relationships
users (id, demographics, betting_profile, financial_metrics, rfm_scores)
bets (id, user_id, sport, odds, stake, outcome, timestamps)
interactions (id, user_id, content, sentiment_analysis, aspects)
segments (id, name, criteria, ml_model_info, statistics)
user_segments (user_id, segment_id, confidence, assignment_details)
```

### API Endpoints
```python
# Sentiment Analysis
POST /api/v1/sentiment/analyze          # Single text analysis
POST /api/v1/sentiment/analyze/batch    # Batch processing
GET  /api/v1/sentiment/stats            # Performance metrics

# Customer Segmentation
GET  /api/v1/customers/segments         # List segments
POST /api/v1/customers/analyze          # Run segmentation analysis
GET  /api/v1/customers/rfm/scores       # RFM analysis results

# Analytics Dashboard
GET  /api/v1/analytics/dashboard        # Key metrics
GET  /api/v1/analytics/sentiment/trends # Sentiment trends
GET  /api/v1/analytics/revenue          # Revenue analytics
```

### ML Model Architecture
```python
# Sentiment Analysis Pipeline
text_input → preprocessing → transformer_model → sentiment_score + confidence
                    ↓
            fallback_model (if transformer fails)
                    ↓
            aspect_extraction → aspect_sentiment_scores

# Customer Segmentation Pipeline
user_data → feature_engineering → rfm_calculation → clustering → segment_assignment
                    ↓
            churn_prediction → risk_assessment → recommendations
```

## 🚀 Development & Deployment

### Local Development Setup
```bash
# Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend
cd frontend
npm install
npm run dev

# Database
docker-compose up -d postgres redis
```

### Docker Deployment
```bash
# Development environment (API, frontend, Postgres, Redis)
docker-compose up -d
```

### Environment Configuration
```bash
# Backend (.env) — copy from backend/env.example
DATABASE_URL=postgresql+asyncpg://user:pass@localhost:5432/gameedge_db
REDIS_URL=redis://localhost:6379
ML_MODEL_PATH=./models
SENTIMENT_MODEL_NAME=cardiffnlp/twitter-roberta-base-sentiment-latest

# Frontend (.env) — copy from frontend/env.example
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📈 Performance & Scalability

### Optimization Strategies
- **Async Processing**: FastAPI async endpoints for concurrent requests
- **Database Optimization**: Proper indexing, query optimization, connection pooling
- **Caching Strategy**: Redis for API responses and ML predictions
- **Frontend Optimization**: Code splitting, lazy loading, virtual scrolling

### Monitoring & Observability
- **Health Checks**: `/health` endpoint for load balancers and Compose
- **Logging**: Structured logging via structlog
- **Error Tracking**: Global exception handling on the API

## 🔒 Security & Compliance

### Security Features
- **Authentication**: JWT-based user authentication
- **Authorization**: Role-based access control
- **Input Validation**: Pydantic models for request validation
- **SQL Injection Protection**: Parameterized queries with SQLAlchemy
- **CORS Configuration**: Proper cross-origin resource sharing

### Data Privacy
- **GDPR Compliance**: Data retention and deletion policies
- **Encryption**: Data encryption in transit and at rest
- **Audit Logging**: Comprehensive activity tracking
- **Access Controls**: Principle of least privilege

## 🧪 Testing Strategy

### Testing Levels
- **Unit Tests**: Individual component testing (pytest)
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Full user journey testing (Playwright)
- **ML Model Tests**: Model accuracy and performance validation

### Test Coverage
```bash
# Backend testing
cd backend
pytest --cov=app --cov-report=html

# Frontend testing
cd frontend
npm run test:coverage
```

## 📚 Documentation & Resources

### API Documentation
- **Interactive Docs**: Swagger UI at `/docs`
- **OpenAPI Spec**: Machine-readable API specification
- **Code Examples**: Request/response examples for all endpoints

### Developer Resources
- **README**: Comprehensive setup and usage instructions
- **Architecture Docs**: System design and implementation details
- **ML Pipeline Guide**: Model training and deployment instructions
- **Deployment Guide**: Production deployment procedures

## 🎯 Competitive Advantages

### Technical Differentiation
1. **Dataset pipeline**: Ingests named Kaggle sources (Sentiment140, Online Retail II, football odds)
2. **Containerized stack**: Docker Compose for API, frontend, Postgres, and Redis
3. **Advanced ML**: Multi-model sentiment with classical ML fallback; RFM + clustering + churn
4. **Operator dashboard**: Next.js UI over FastAPI analytics endpoints
5. **Sports Betting Focus**: Domain-specific language and aspect vocabulary

### Business Value
1. **Customer Intelligence**: Segmentation and churn prediction endpoints
2. **Sentiment Analysis**: Text scoring for feedback and social-style content
3. **Performance Analytics**: Dashboard and revenue/behavior API routes
4. **Personalization**: Recommendation endpoint for segmented users

## 🚀 Future Roadmap

### Phase 2 Enhancements
- **GPT Integration**: Natural language insights and recommendations
- **Real-time Edge Detection**: Dynamic betting opportunity identification
- **Social Media Integration**: Twitter/Reddit sentiment analysis
- **Geographic Intelligence**: Location-based behavior patterns
- **Advanced Risk Models**: Problem gambling detection algorithms

### Phase 3 Innovations
- **Predictive Analytics**: Advanced forecasting models
- **Market Correlation**: Social sentiment to odds movement analysis
- **Personalized Strategies**: AI-driven betting recommendations
- **Multi-platform Support**: Mobile apps and API integrations
- **Machine Learning Operations**: Automated model lifecycle management

## 📞 Support & Contact

### Getting Help
- **Documentation**: Comprehensive guides and tutorials
- **API Reference**: Interactive API documentation
- **Issue Tracking**: GitHub issues for bug reports
- **Community**: Developer community and discussions

### Contributing
- **Code Standards**: ESLint, Prettier, Black, isort
- **Testing Requirements**: Minimum 80% test coverage
- **Documentation**: Inline code documentation and README updates
- **Pull Requests**: Feature branches with conventional commits

---

**GameEdge Intelligence** - Transforming sports betting through AI-powered analytics and customer intelligence.
