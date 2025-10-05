import axios from "axios";
export const BASEURL = "http://192.168.1.20:3002/v1";
export const ImgURL = "http://192.168.1.20:3002/uploads/";

export const createApiConfig = (apiName, data) => {
  const headers = {
    "Content-Type": "application/json",
  };

  return {
    url: `${BASEURL}/${apiName}`,
    method: "post",
    headers,
    data,
  };
};

export const addProductApi = async (data) => {
  const apiName = "add-product";
  const config = await createApiConfig(apiName, data);
  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getProductApi = async (data) => {
  const apiName = "getProduct";
  const config = await createApiConfig(apiName, data);

  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const productOrderApi = async (data) => {
  const apiName = "place_order";
  const config = await createApiConfig(apiName, data);
  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createUserDetailsApi = async (data) => {
  const apiName = "user_details";
  const config = await createApiConfig(apiName, data);
  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    throw error;
  }
};
