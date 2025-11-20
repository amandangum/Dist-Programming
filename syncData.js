import axios from "axios";

const servers = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
];

const syncData = async (originUrl, data) => {
  for (const server of servers) {
    if (server !== originUrl) {
      try {
        await axios.post(`${server}/set`, data);
        console.log(`✅ Synced data to ${server}`);
      } catch (error) {
        console.error(`❌ Failed to sync to ${server}:`, error.message);
      }
    }
  }
};

export default syncData;
