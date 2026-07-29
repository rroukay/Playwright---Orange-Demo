import dotenv from 'dotenv';

dotenv.config();

export const env = {
  orangeHrmUsername: process.env.ORANGEHRM_USERNAME || '',
  orangeHrmPassword: process.env.ORANGEHRM_PASSWORD || '',
};
