// version-bump.js
import { Bumper } from 'conventional-recommended-bump';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function recommendVersionBump() {
  try {
    const bumper = new Bumper(__dirname).loadPreset('angular');
    const recommendation = await bumper.bump();
    console.log('Recommended version bump:', recommendation.releaseType);
    if (recommendation.reason) {
      console.log('Reason:', recommendation.reason);
    }
  } catch (error) {
    console.error('Error recommending version bump:', error.message);
  }
}

recommendVersionBump();