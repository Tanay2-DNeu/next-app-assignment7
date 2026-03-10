import { TodoType } from "@/types";

type TodoPageProps = {
  params: Promise<{
    todoId: string;
  }>;
};

export const generateStaticParams = async () => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos`);

  if (!res.ok) {
    throw new Error("Failed to fetch todo");
  }

  const results: TodoType[] = await res.json();

  return results.map((td) => ({ todoId: td.id.toString() }));
};

export const dynamicParams = false;

const TodoPage = async ({ params }: TodoPageProps) => {
  const param = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${param.todoId}`,
    { next: { revalidate: 60 } },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch todo");
  }

  const result: TodoType = await res.json();

  return (
    <div className="text-2xl italic text-lime-600 py-6 px-2">
      <h1 className="text-3xl mb-4 text-foreground">SSG + ISR</h1>
      <p>
        Id: <span className="text-destructive">{result.id}</span>
      </p>
      <p>
        Title: <span className="text-destructive">{result.title}</span>
      </p>
      <p>
        Completed:{" "}
        <span className="text-destructive">{`${result.completed}`}</span>
      </p>
    </div>
  );
};

export default TodoPage;
