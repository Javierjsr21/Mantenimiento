import axios from "axios";

const API_URL = "https://localhost:7206/api/mantenimientos";

export const getMantenimientos = () => axios.get(API_URL);
export const getMantenimientoById = (id) => axios.get(`${API_URL}/${id}`);
export const createMantenimiento = (data) => axios.post(API_URL, data);
