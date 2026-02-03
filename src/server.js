import 'dotenv/config';
import app from './app.js';

const port = process.env.PORT || 3001;

app.listen(port, () => {
  console.log('PORT is running on the server:', port);
});
