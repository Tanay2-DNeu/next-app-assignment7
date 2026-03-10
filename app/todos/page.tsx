import Link from "next/link";
import { TodoType } from "@/types";
import { revalidateTodos } from "@/app/actions";

const TodosPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos", {
    next: {
      tags: ["todos"],
    },
  });

  const todos: TodoType[] = await res.json();

  return (
    <div className="text-2xl py-6 px-4 bg-background text-foreground min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Server Side Rendering</h1>

        <form action={revalidateTodos}>
          <button
            type="submit"
            className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-colors
            "
          >
            Revalidate Todos Cache
          </button>
        </form>
      </div>

      <table className="w-full border-collapse rounded-lg overflow-hidden shadow-md bg-card text-card-foreground border border-border">
        <thead className="bg-muted text-muted-foreground">
          <tr>
            <th className="p-3 text-left">Id</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Completed</th>
          </tr>
        </thead>

        <tbody>
          {todos.slice(0, 10).map((td) => (
            <tr
              key={td.id}
              className="border-b border-border hover:bg-muted/50 transition-colors duration-200"
            >
              <td className="p-3">{td.id}</td>

              <td className="p-3 capitalize">
                <Link
                  href={`/todos/${td.id}`}
                  className="underline italic text-primary hover:opacity-80 hover:no-underline focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded transition-all duration-200
                  "
                >
                  {td.title}
                </Link>
              </td>

              <td
                className={`p-3 font-medium ${
                  td.completed ? "text-primary" : "text-destructive"
                }`}
              >
                {td.completed ? "Yes" : "No"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TodosPage;
