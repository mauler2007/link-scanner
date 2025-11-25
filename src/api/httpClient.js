import axios from "axios";
import cpservmConfig from "@/config/cpservmConfig";

const httpClient = axios.create({
  baseURL: cpservmConfig.baseURL,
  // тут можна додати timeout, headers тощо
});

export default httpClient;