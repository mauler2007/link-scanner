import axios from "axios";
import cpservmConfig from "@/config/cpservmConfig";

const httpClient = axios.create({
  baseURL: cpservmConfig.baseURL,
});

export default httpClient;