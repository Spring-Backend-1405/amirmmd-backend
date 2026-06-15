import 'dotenv/config';

import app from './app.js';
import { nodeEnv, port } from './config/env.js';

app.listen(port, () => {
  console.log(`Server running in ${nodeEnv} mode on port ${port}`);
});
