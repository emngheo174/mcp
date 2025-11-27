<script>
export default {
  data() {
    return {
      API_BASE: 'http://localhost:3000',
      todos: [],
      newTodoText: '',
      loading: false,
      status: {
        message: '',
        isError: false
      },
      editingId: null,
      editText: ''
    };
  },
  methods: {
    async callTool(name, body = {}) {
      // 1. Define the payload according to the MCP structure tool_name và arguments
      const mcpPayload = {
          tool_name: name,
          arguments: body 
      };

      try {
          // 2. Send a request to the server’s common endpoint
          const res = await fetch(`${this.API_BASE}/api/tool/execute`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(mcpPayload) // Gửi payload MCP
          });

          if (!res.ok) {
              throw new Error(`HTTP error! status: ${res.status}`);
          }

          const data = await res.json();
          
          // Make sure the loadTodos function receives the array directly from the result
          // If the server returns { tool_name: '...', result: [...] }
          if (name === 'todo_list' && data.result) {
              return data.result; 
          }

          // Return result
          return data.result; 
          
      } catch (error) {
          console.error('API Error:', error);
          throw error;
      }
  },

    async loadTodos() {
      this.loading = true;
      try {
        const result = await this.callTool('todo_list', {});
        this.todos = Array.isArray(result) ? result : [];
        this.showStatus('Todos loaded successfully', false);
      } catch (error) {
        this.showStatus('Failed to load todos', true);
        this.todos = [];
      } finally {
        this.loading = false;
      }
    },

    async createTodo() {
      if (!this.newTodoText.trim()) {
        this.showStatus('Please enter a todo text', true);
        return;
      }

      this.loading = true;
      try {
        await this.callTool('todo_create', { text: this.newTodoText.trim() });
        this.newTodoText = '';
        this.showStatus('Todo created successfully', false);
        await this.loadTodos();
      } catch (error) {
        this.showStatus('Failed to create todo', true);
      } finally {
        this.loading = false;
      }
    },

    startEdit(todo) {
      this.editingId = todo.id;
      this.editText = todo.text;
      this.$nextTick(() => {
        const input = this.$refs.editInput;
        if (input && input[0]) {
          input[0].focus();
        }
      });
    },

    cancelEdit() {
      this.editingId = null;
      this.editText = '';
    },

    async updateTodo(id) {
      if (!this.editText.trim()) {
        this.showStatus('Todo text cannot be empty', true);
        return;
      }

      this.loading = true;
      try {
        await this.callTool('todo_update', { id, text: this.editText.trim() });
        this.editingId = null;
        this.editText = '';
        this.showStatus('Todo updated successfully', false);
        await this.loadTodos();
      } catch (error) {
        this.showStatus('Failed to update todo', true);
      } finally {
        this.loading = false;
      }
    },

    async deleteTodo(id) {
      if (!confirm('Are you sure you want to delete this todo?')) {
        return;
      }

      this.loading = true;
      try {
        await this.callTool('todo_delete', { id });
        this.showStatus('Todo deleted successfully', false);
        await this.loadTodos();
      } catch (error) {
        this.showStatus('Failed to delete todo', true);
      } finally {
        this.loading = false;
      }
    },

    showStatus(message, isError = false) {
      this.status.message = message;
      this.status.isError = isError;
      setTimeout(() => {
        this.status.message = '';
      }, 3000);
    }
  },
  mounted() {
    this.loadTodos();
  }
}
</script>

<template>
  <div id="app">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-2">📝 MCP Todo App</h1>
      </div>

      <!-- Status Messages -->
      <transition name="fade">
        <div v-if="status.message"
          :class="['p-3 rounded-lg mb-4 text-sm', status.isError ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800']">
          {{ status.message }}
        </div>
      </transition>

      <!-- Add Todo Card -->
      <div class="bg-white rounded-xl p-6 shadow-xl mb-5">
        <h2 class="text-xl font-semibold mb-5">Add New Todo</h2>
        <form @submit.prevent="createTodo">
          <div class="mb-4">
            <label for="newTodoTitle" class="block mb-2 font-semibold text-gray-700">
              Todo title *
            </label>
            <input v-model="newTodoText" type="text" id="newTodoTitle" required placeholder="Enter todo title..."
              class="w-full px-3 py-3 border-2 border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors" />
          </div>
          <div class="flex gap-3">
            <button type="submit" :disabled="loading"
              class="px-6 py-3 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <span v-if="!loading">Add Todo</span>
              <span v-else class="flex items-center gap-2">
                <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Adding...
              </span>
            </button>
            <button type="button" @click="loadTodos" :disabled="loading"
              class="px-6 py-3 bg-indigo-500 text-white rounded-lg text-sm font-semibold hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              Refresh
            </button>
          </div>
        </form>
      </div>

      <!-- Todo List Card -->
      <div class="bg-white rounded-xl p-6 shadow-xl">
        <h2 class="text-xl font-semibold mb-5">Your Todos</h2>

        <!-- Loading State -->
        <div v-if="loading && todos.length === 0" class="text-center py-10">
          <div class="inline-block w-8 h-8 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin">
          </div>
        </div>

        <!-- Empty State -->
        <div v-else-if="todos.length === 0" class="text-center py-10 text-gray-500">
          <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2">
            </path>
          </svg>
          <p class="text-lg">No todos yet. Add one to get started!</p>
        </div>

        <!-- Todo List -->
        <ul v-else class="space-y-3">
          <transition-group name="list">
            <li v-for="todo in todos" :key="todo.id"
              class="bg-gray-50 p-4 rounded-lg flex gap-2 justify-between items-start hover:translate-x-1 hover:shadow-md transition-all">
              <div class="flex-1">
                <div v-if="editingId === todo.id" class="mb-2">
                  <input v-model="editText" @keyup.enter="updateTodo(todo.id)" @keyup.esc="cancelEdit"
                    class="w-full px-3 py-2 border-2 border-indigo-500 rounded-lg text-sm focus:outline-none"
                    ref="editInput" />
                </div>
                <div v-else class="text-base font-semibold text-gray-800 mb-1">
                  {{ todo.text }}
                </div>
                <div class="text-xs text-gray-400">
                  ID: {{ todo.id }}
                </div>
              </div>
              <div class="flex gap-1">
                <button v-if="editingId === todo.id" @click="updateTodo(todo.id)"
                  class="px-6 py-3 bg-blue-500 text-white text-xs font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                  Save
                </button>
                <button v-if="editingId === todo.id" @click="cancelEdit"
                  class="px-6 py-3 bg-gray-500 text-white text-xs font-semibold rounded-lg hover:bg-gray-600 transition-colors">
                  Cancel
                </button>
                <button v-if="editingId !== todo.id" @click="startEdit(todo)"
                  class="px-6 py-3 bg-yellow-500 text-white text-xs font-semibold rounded-lg hover:bg-yellow-600 transition-colors">
                  Edit
                </button>
                <button @click="deleteTodo(todo.id)" :disabled="loading"
                  class="px-6 py-3 bg-red-500 text-white text-xs font-semibold rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50">
                  Delete
                </button>
              </div>
            </li>
          </transition-group>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Fade transition for status messages */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* List transition */
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
