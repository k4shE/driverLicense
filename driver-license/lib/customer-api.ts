import { AxiosError } from "axios";
import { apiClient } from "@/lib/api-client";
import {
  type CustomerMutationPayload,
  type CustomerRecord,
  getCustomerList,
  getCustomerRecord,
} from "@/lib/customer";
import { extractErrorMessage } from "@/lib/utils";

const CUSTOMERS_BASE_PATH = "/api/admin/customers";

function handleCustomerApiError(error: unknown, fallbackMessage: string): never {
  if (error instanceof AxiosError) {
    const responseMessage =
      typeof error.response?.data?.message === "string"
        ? error.response.data.message
        : null;

    throw new Error(responseMessage ?? fallbackMessage);
  }

  throw new Error(extractErrorMessage(error, fallbackMessage));
}

export async function listCustomers(query: string): Promise<CustomerRecord[]> {
  try {
    const response = await apiClient.get(CUSTOMERS_BASE_PATH, {
      params: query ? { q: query } : undefined,
    });

    return getCustomerList(response.data);
  } catch (error) {
    handleCustomerApiError(error, "Customer жагсаалт ачаалж чадсангүй.");
  }
}

export async function getCustomerById(id: string): Promise<CustomerRecord> {
  try {
    const response = await apiClient.get(`${CUSTOMERS_BASE_PATH}/${id}`);
    const customer = getCustomerRecord(response.data);

    if (!customer) {
      throw new Error("Customer олдсонгүй.");
    }

    return customer;
  } catch (error) {
    handleCustomerApiError(error, "Customer мэдээлэл ачаалж чадсангүй.");
  }
}

export async function updateCustomerIsForceSkip(
  id: string,
  isForceSkip: boolean
): Promise<CustomerRecord> {
  try {
    const response = await apiClient.put(`${CUSTOMERS_BASE_PATH}/${id}`, {
      isForceSkip,
    });
    const customer = getCustomerRecord(response.data);

    if (!customer) {
      throw new Error("Customer шинэчлэгдсэн мэдээлэл олдсонгүй.");
    }

    return customer;
  } catch (error) {
    handleCustomerApiError(error, "Төлөв хадгалах үед алдаа гарлаа.");
  }
}

export async function updateCustomer(
  id: string,
  payload: CustomerMutationPayload
): Promise<CustomerRecord> {
  try {
    const response = await apiClient.put(`${CUSTOMERS_BASE_PATH}/${id}`, payload);
    const customer = getCustomerRecord(response.data);

    if (!customer) {
      throw new Error("Customer шинэчлэгдсэн мэдээлэл олдсонгүй.");
    }

    return customer;
  } catch (error) {
    handleCustomerApiError(error, "Customer хадгалах үед алдаа гарлаа.");
  }
}
