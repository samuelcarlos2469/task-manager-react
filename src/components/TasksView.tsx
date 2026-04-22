import React, { type ReactNode } from "react";

type TasksViewProps = {
  children?: ReactNode;
  className?: string;
};

export default function TasksView({ children, className }: TasksViewProps) {
  const content = children
    ? React.Children.map(children, (child) => (
        <div className="space-y-3 flex justify-center">{child}</div>
      ))
    : null;

  return (
    <section className="bg-white dark:bg-gray-900">
      <div className="container px-6 py-10 mx-auto">
        <div
          className={
            className ||
            "grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-16 md:grid-cols-2 xl:grid-cols-3"
          }
        >
          {content}
        </div>
      </div>
    </section>
  );
}
