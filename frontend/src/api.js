import axios from 'axios';


const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';


export async function sendMessage(text) {
    const resp = await axios.post(`${API_BASE}/api/message`, { text });
    return resp.data;
}