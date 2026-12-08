import { $api } from "@/lib/api/client";

export const diller = {
  createDiller: async (formData) => {
    const { data } = await $api.post("/products/dealer/", {
      full_name: formData.fullName,
      phone: formData.phone,
      email: formData.email,
    });
    return data;
  },
};