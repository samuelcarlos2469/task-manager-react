import type { ReactNode } from "react";

type TasksViewProps = {
  children?: ReactNode;
};

export default function TasksView({ children }: TasksViewProps) {
  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="container px-6 py-10 mx-auto">
        <div className="flex flex-wrap items-start justify-center gap-6 mt-8 xl:mt-12">
          {children}
        </div>
      </div>
    </section>
  );
}
