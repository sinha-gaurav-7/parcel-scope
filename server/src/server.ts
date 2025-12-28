import express, { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from './routes';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ 
  origin: '*', 
  credentials: true 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'ParcelScope API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: 'GET /v1/health',
      parcels: 'GET /v1/parcels',
      parcelDetail: 'GET /v1/parcels/:id'
    }
  });
});

app.use('/v1', routes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`
  });
});

app.listen(PORT, () => {
  console.log('=================================');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📚 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('=================================');
});