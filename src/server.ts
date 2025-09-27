import express from 'express';
import swaggerUi from 'swagger-ui-express';
import * as fs from 'fs';
import * as path from 'path';
import { load } from 'js-yaml';
import { RegisterRoutes } from './routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

RegisterRoutes(app);

app.use('/docs', swaggerUi.serve, async (_req: express.Request, res: express.Response) => {
  const yamlFile = path.join(__dirname, '../dist/swagger.yaml');
  const yamlContent = fs.readFileSync(yamlFile, 'utf8');
  const swaggerDocument = load(yamlContent) as swaggerUi.JsonObject;
  return res.send(swaggerUi.generateHTML(swaggerDocument));
});

app.get('/', (_req: express.Request, res: express.Response) => {
  res.redirect('/docs');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/docs`);
});
