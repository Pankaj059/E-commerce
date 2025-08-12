let productsApi = "https://api.escuelajs.co/api/v1/products";

let params = {
  offset: 0,
  limit: 10,
};
export const getProducts = async () => {
  try {
    const res = await fetch(`${productsApi}?${params}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Login failed");
    }

    const data = await res.json();
    return data;
  } catch (err: any) {
    throw new Error(err.message);
  }
};
