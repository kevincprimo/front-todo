import { useState } from 'react';
import TodoItem from '../components/TodoItem';

export default function TodoListPage() {
  // 1. Criando o estado para armazenar o texto da pesquisa
  const [searchTerm, setSearchTerm] = useState('');

  const mockTodos = [
    { id: 1, title: 'Finalizar o protótipo no Figma', completed: true },
    { id: 2, title: 'Configurar o Tailwind CSS', completed: true },
    { id: 3, title: 'Criar a tela de Login e Cadastro', completed: false },
    { id: 4, title: 'Integrar a API com o fetch', completed: false },
  ];

  // 2. Lógica do Filtro
  // Pegamos a lista original e filtramos. O toLowerCase() garante que 
  // a pesquisa funcione independente de letras maiúsculas ou minúsculas.
  const filteredTodos = mockTodos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex justify-center">
      <div className="w-full max-w-2xl bg-white p-6 rounded-xl shadow-md h-fit">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Minha TODO List
        </h1>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Pesquisar tarefas pelo nome..."
            // 3. Conectando o input ao estado
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        {/* Header da Lista */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-700">Suas Tarefas</h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition">
            + Novo TODO
          </button>
        </div>

        {/* Renderização da Lista Filtrada */}
        <div className="flex flex-col gap-3">
          {/* 4. Usando o filteredTodos no lugar do mockTodos */}
          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoItem 
                key={todo.id} 
                title={todo.title} 
                completed={todo.completed} 
              />
            ))
          ) : (
            <div className="p-4 border border-gray-200 rounded-lg text-gray-500 text-center bg-gray-50">
              Nenhuma tarefa encontrada com "{searchTerm}".
            </div>
          )}
        </div>

      </div>
    </div>
  );
}