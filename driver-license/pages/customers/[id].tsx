import { useState } from "react";
import { useRouter } from "next/router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/AdminLayout";
import {
  CustomerDetailSkeleton,
  CustomerDetailView,
} from "@/components/customer/CustomerDetailView";
import {
  getCustomerAdditionInfo,
  getCustomerEntityId,
  getCustomerEntityType,
  getCustomerId,
  getCustomerIsForceSkip,
  getCustomerLastServicedDate,
} from "@/lib/customer";
import { getCustomerById, updateCustomer } from "@/lib/customer-api";
import { extractErrorMessage } from "@/lib/utils";
import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";
import { useToast } from "@/components/common/Toast";

function CustomerDetailPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const id = getId(router.query.id);
  const [isForceSkipOverride, setIsForceSkipOverride] = useState<boolean | null>(
    null
  );

  const customerQuery = useQuery({
    queryKey: ["customer", id],
    queryFn: () => getCustomerById(id),
    enabled: router.isReady && Boolean(id),
  });
  const isForceSkip =
    isForceSkipOverride ??
    (customerQuery.data ? getCustomerIsForceSkip(customerQuery.data) : false);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!customerQuery.data) {
        throw new Error("Customer олдсонгүй.");
      }

      const entityType = getCustomerEntityType(customerQuery.data);
      const entityId = getCustomerEntityId(customerQuery.data);

      if (!entityType || !entityId) {
        throw new Error("Customer-ийн entity мэдээлэл дутуу байна.");
      }

      return updateCustomer(id, {
        customerId: getCustomerId(customerQuery.data),
        entityType,
        entityId,
        lastServicedDate: getCustomerLastServicedDate(customerQuery.data),
        additionInfo: getCustomerAdditionInfo(customerQuery.data),
        isForceSkip,
      });
    },
    onSuccess: (updatedCustomer) => {
      queryClient.setQueryData(["customer", id], updatedCustomer);
      setIsForceSkipOverride(null);
      showToast("Customer амжилттай шинэчлэгдлээ.", "success");
    },
    onError: (error) => {
      showToast(
        extractErrorMessage(error, "Customer хадгалах үед алдаа гарлаа."),
        "error"
      );
    },
  });

  return (
    <AdminLayout>
      {!router.isReady || customerQuery.isLoading ? (
        <CustomerDetailSkeleton />
      ) : customerQuery.isError ? (
        <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-center text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          {customerQuery.error instanceof Error
            ? customerQuery.error.message
            : "Customer мэдээлэл ачаалж чадсангүй."}
        </div>
      ) : customerQuery.data ? (
        <CustomerDetailView
          customer={customerQuery.data}
          isForceSkip={isForceSkip}
          isSaving={saveMutation.isPending}
          onToggleStatus={() => setIsForceSkipOverride(!isForceSkip)}
          onSave={() => saveMutation.mutate()}
        />
      ) : (
        <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-center text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          Customer олдсонгүй.
        </div>
      )}
    </AdminLayout>
  );
}

function getId(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default withAuth(CustomerDetailPage);

export const getServerSideProps = withAuthServerSideProps();
