import type { ReactNode } from "react";
import { AppHeader } from "@/components/common/Header";

type AdminLayoutProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

const DEFAULT_TITLE = "Жолооны үнэмлэхний киоск үйлчүүлэгчийн мэдээлэл";
const DEFAULT_DESCRIPTION =
  'Үйлчлүүлэгчийн мэдээлэл шалгах болон "30 хоног" төлвийг өөрчлөх хэсэг.';

export default function AdminLayout({
  children,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
}: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <AppHeader title={title} description={description} />
        {children}
      </div>
    </div>
  );
}
