import * as dotenv from 'dotenv';
dotenv.config();

if (!process.env.ALCHEMY_API_KEY) {
  throw new Error('ALCHEMY_API_KEY is not set. Define it in your .env file.');
}

export const ALCHEMY_API_KEY = process.env.ALCHEMY_API_KEY;
export const BEACON_DEPOSIT_CONTRACT_ADDRESS =
  '0x00000000219ab540356cBB839Cbe05303d7705Fa';
