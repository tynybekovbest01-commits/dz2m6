import './App.css';
import { useQuery } from '@tanstack/react-query';

const TODOS_URL = 'https://jsonplaceholder.typicode.com/todos';

async function fetchTodos() {
  const response = await fetch(TODOS_URL);

  if (!response.ok) {
    throw new Error('Не удалось загрузить список задач.');
  }

  return response.json();
}

function App() {
  const { data: todos = [], isLoading, isError, error } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });

  return (
    <main className="app">
      <section className="todos">
        <p className="todos__label">React Query GET request</p>
        <h1>Список задач</h1>
        <p className="todos__subtitle">{TODOS_URL}</p>

        {isLoading && <p className="todos__status">Загрузка задач...</p>}

        {isError && (
          <p className="todos__status todos__status_error">
            {error.message}
          </p>
        )}

        {!isLoading && !isError && (
          <>
            <p className="todos__count">Всего задач: {todos.length}</p>
            <ul className="todos__list">
              {todos.map((todo) => (
                <li className="todos__item" key={todo.id}>
                  <div>
                    <span className="todos__id">#{todo.id}</span>
                    <p className="todos__title">{todo.title}</p>
                  </div>
                  <span
                    className={
                      todo.completed
                        ? 'todos__badge todos__badge_done'
                        : 'todos__badge todos__badge_pending'
                    }
                  >
                    {todo.completed ? 'Выполнено' : 'В процессе'}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
