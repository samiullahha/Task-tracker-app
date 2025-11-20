"use client";
import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, Check, X, Circle, CheckCircle2, Moon, Sun } from 'lucide-react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('todos') || '[]');
    const savedTheme = localStorage.getItem('darkMode') === 'true';
    setTodos(saved);
    setDarkMode(savedTheme);
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      }]);
      setInputValue('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditValue(text);
  };

  const saveEdit = () => {
    if (editValue.trim()) {
      setTodos(todos.map(t => 
        t.id === editingId ? { ...t, text: editValue.trim() } : t
      ));
    }
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleEditKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900' 
        : 'bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100'
    } py-4 sm:py-6 md:py-8 px-3 sm:px-4`}>
      <div className="max-w-3xl mx-auto">
        {/* Header with Dark Mode Toggle */}
        <div className="flex justify-between items-start mb-6 sm:mb-8 gap-2 sm:gap-4">
          <div>
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-2 ${
              darkMode 
                ? 'bg-gradient-to-r from-gray-100 to-slate-300 bg-clip-text text-transparent' 
                : 'bg-gradient-to-r from-gray-800 to-slate-600 bg-clip-text text-transparent'
            }`}>
              My Tasks
            </h1>
            <p className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Stay organized, stay productive ✨
            </p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl transition-all shadow-lg hover:shadow-xl flex-shrink-0 ${
              darkMode
                ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400'
                : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            {darkMode ? <Sun className="w-5 h-5 sm:w-6 sm:h-6" /> : <Moon className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className={`rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-lg transition-colors ${
            darkMode 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <div className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>
              {stats.total}
            </div>
            <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Total
            </div>
          </div>
          <div className={`rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-lg transition-colors ${
            darkMode 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <div className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
              {stats.active}
            </div>
            <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Active
            </div>
          </div>
          <div className={`rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-lg transition-colors ${
            darkMode 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <div className={`text-xl sm:text-2xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
              {stats.completed}
            </div>
            <div className={`text-xs sm:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Done
            </div>
          </div>
        </div>

        {/* Add Todo Form */}
        <div className="mb-4 sm:mb-6">
          <div className={`rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-6 transition-colors ${
            darkMode 
              ? 'bg-gray-800 border border-gray-700' 
              : 'bg-white border border-gray-200'
          }`}>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="What needs to be done? 🎯"
                className={`flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 rounded-xl focus:outline-none transition-colors text-sm sm:text-base ${
                  darkMode
                    ? 'bg-gray-900 border-gray-600 text-gray-100 placeholder-gray-500 focus:border-gray-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-gray-500'
                }`}
              />
              <button
                onClick={addTodo}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl text-sm sm:text-base ${
                  darkMode
                    ? 'bg-gradient-to-r from-gray-700 to-slate-700 hover:from-gray-600 hover:to-slate-600 text-gray-100'
                    : 'bg-gradient-to-r from-gray-700 to-slate-700 hover:from-gray-800 hover:to-slate-800 text-white'
                }`}
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className={`flex gap-1 sm:gap-2 mb-4 sm:mb-6 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 shadow-lg ${
          darkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          {['all', 'active', 'completed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-1.5 sm:py-2 px-2 sm:px-4 rounded-lg sm:rounded-xl font-medium transition-all capitalize text-xs sm:text-base ${
                filter === f
                  ? darkMode
                    ? 'bg-gradient-to-r from-gray-700 to-slate-700 text-gray-100 shadow-md'
                    : 'bg-gradient-to-r from-gray-700 to-slate-700 text-white shadow-md'
                  : darkMode
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Todos List */}
        <div className="space-y-2 sm:space-y-3">
          {filteredTodos.length === 0 ? (
            <div className={`rounded-xl sm:rounded-2xl p-8 sm:p-12 text-center shadow-lg transition-colors ${
              darkMode 
                ? 'bg-gray-800 border border-gray-700' 
                : 'bg-white border border-gray-200'
            }`}>
              <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">📝</div>
              <p className={`text-sm sm:text-lg ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {filter === 'completed' ? 'No completed tasks yet' : 
                 filter === 'active' ? 'No active tasks' : 
                 'No tasks yet. Add one to get started!'}
              </p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div
                key={todo.id}
                className={`rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-lg border-2 transition-all hover:shadow-xl ${
                  todo.completed 
                    ? darkMode
                      ? 'border-green-900 bg-gray-800/50'
                      : 'border-green-200 bg-green-50'
                    : darkMode
                      ? 'border-gray-700 bg-gray-800 hover:border-gray-600'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {editingId === todo.id ? (
                  <div className="flex gap-1.5 sm:gap-2">
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleEditKeyPress}
                      className={`flex-1 px-3 sm:px-4 py-2 border-2 rounded-xl focus:outline-none transition-colors text-sm sm:text-base ${
                        darkMode
                          ? 'bg-gray-900 border-gray-600 text-gray-100 focus:border-gray-500'
                          : 'bg-white border-gray-300 text-gray-800 focus:border-gray-500'
                      }`}
                      autoFocus
                    />
                    <button
                      onClick={saveEdit}
                      className={`p-2 rounded-xl transition-colors flex-shrink-0 ${
                        darkMode
                          ? 'bg-green-700 hover:bg-green-600 text-white'
                          : 'bg-green-500 hover:bg-green-600 text-white'
                      }`}
                    >
                      <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className={`p-2 rounded-xl transition-colors flex-shrink-0 ${
                        darkMode
                          ? 'bg-red-700 hover:bg-red-600 text-white'
                          : 'bg-red-500 hover:bg-red-600 text-white'
                      }`}
                    >
                      <X className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      className="flex-shrink-0 transition-transform hover:scale-110"
                    >
                      {todo.completed ? (
                        <CheckCircle2 className={`${darkMode ? 'text-green-400' : 'text-green-500'} w-6 h-6 sm:w-7 sm:h-7`} />
                      ) : (
                        <Circle className={`${darkMode ? 'text-gray-600' : 'text-gray-400'} w-6 h-6 sm:w-7 sm:h-7`} />
                      )}
                    </button>
                    <span className={`flex-1 text-sm sm:text-base md:text-lg break-words ${
                      todo.completed 
                        ? darkMode
                          ? 'line-through text-gray-500'
                          : 'line-through text-gray-500'
                        : darkMode
                          ? 'text-gray-100'
                          : 'text-gray-800'
                    }`}>
                      {todo.text}
                    </span>
                    <button
                      onClick={() => startEdit(todo.id, todo.text)}
                      className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-colors flex-shrink-0 ${
                        darkMode
                          ? 'text-blue-400 hover:bg-gray-700'
                          : 'text-blue-500 hover:bg-blue-50'
                      }`}
                    >
                      <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl transition-colors flex-shrink-0 ${
                        darkMode
                          ? 'text-red-400 hover:bg-gray-700'
                          : 'text-red-500 hover:bg-red-50'
                      }`}
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <div className={`mt-4 sm:mt-6 text-center text-xs sm:text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            {stats.active} {stats.active === 1 ? 'task' : 'tasks'} remaining
          </div>
        )}
      </div>
    </div>
  );
}