import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import AdminLayout from "@/components/AdminLayout";
import { CustomerSearchBar } from "@/components/customer/CustomerSearchBar";
import { CustomerTable } from "@/components/customer/CustomerTable";
import { listCustomers } from "@/lib/customer-api";
import { getSingleQueryValue } from "@/lib/utils";
import { withAuth, withAuthServerSideProps } from "@/lib/with-auth";

function CustomersPage() {
  const router = useRouter();
  const query = getSingleQueryValue(router.query.q);
  const [searchValue, setSearchValue] = useState(query);

  useEffect(() => {
    setSearchValue(query);
  }, [query]);

  const customersQuery = useQuery({
    queryKey: ["customers", query],
    queryFn: () => listCustomers(query),
  });

  const items = customersQuery.data ?? [];
  const resultLabel = query
    ? `${items.length} үйлчлүүлэгч олдлоо`
    : `${items.length} үйлчлүүлэгч бүртгэлтэй байна`;

  const handleSubmit = () => {
    const nextQuery = searchValue.trim();
    void router.push(
      {
        pathname: "/customers",
        query: nextQuery ? { q: nextQuery } : {},
      },
      undefined,
      { shallow: true }
    );
  };

  const handleClear = () => {
    setSearchValue("");
    void router.push("/customers", undefined, { shallow: true });
  };

  return (
    <AdminLayout>
      <section className="space-y-6 rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
        <CustomerSearchBar
          value={searchValue}
          resultLabel={resultLabel}
          isSubmitting={customersQuery.isFetching}
          onChange={setSearchValue}
          onSubmit={handleSubmit}
          onClear={handleClear}
        />

        {customersQuery.isLoading ? (
          <div className="rounded-2xl border border-zinc-200 bg-white/50 px-6 py-16 text-center text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950/40 dark:text-zinc-300">
            <p className="text-base font-medium">Үйлчлүүлэгч ачаалж байна...</p>
          </div>
        ) : customersQuery.isError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            {customersQuery.error instanceof Error
              ? customersQuery.error.message
              : "Customer жагсаалт ачаалж чадсангүй."}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white/50 px-6 py-16 text-center text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950/40 dark:text-zinc-300">
            <p className="text-base font-medium">Үйлчлүүлэгч олдсонгүй.</p>
            <p className="mt-1 text-sm">
              Хайлтын утгыг өөрчлөөд дахин оролдоно уу.
            </p>
          </div>
        ) : (
          <CustomerTable items={items} />
        )}
      </section>
    </AdminLayout>
  );
}

export default withAuth(CustomersPage);

export const getServerSideProps = withAuthServerSideProps();
