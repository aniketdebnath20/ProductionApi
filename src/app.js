import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import logger from './config/logger.js';
import authRoutes from './routes/auth.js';
import securityMiddleware from './middleware/security.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// Morgan + Winston integration
app.use(
  morgan('combined', {
    stream: {
      write: message => logger.info(message.trim()),
    },
  })
);

app.use(securityMiddleware);

app.use('/api/auth', authRoutes);
// app.use("/api/users", userRotues);

app.get('/', (req, res) => {
  logger.info('Hello logger route hit');
  res.status(200).send('hello from the app file');
});

export default app;
