import axios from "axios";

const api = axios.create({
	headers: {
		'Content-Type': 'application/json'
	},
	baseURL: process.env.API_ENDPOINT ?? process.env.NEXT_PUBLIC_API_ENDPOINT
});

export default api;