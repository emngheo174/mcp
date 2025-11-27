const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000; 

app.use(cors());
app.use(express.json());

// 🛠️ Simple To-Do DB (in-memory)
let todos = [
    { id: 1, text: "MCP-UI project", completed: false },
];
let nextId = 3;


const toolHandlers = {
    // todo_create (Expect arguments: { text: "..." })
    todo_create: (data) => {
        const text = data.text;
        if (!text) return { success: false, error: "Text required" };

        const newTodo = { id: nextId, text: text, completed: false };
        todos.push(newTodo);
        nextId++;
        return { success: true, id: newTodo.id }; 
    },

    // todo_list (Expect return array trực tiếp)
    todo_list: () => {
        // Return array To-Do
        return todos; 
    },

    // todo_update (Expect arguments: { id: N, text: "..." })
    todo_update: (data) => {
        const todoId = data.id;
        const todo = todos.find(t => t.id === todoId);

        if (!todo) return { success: false, error: `Todo with id ${todoId} not found` };

        if (data.text !== undefined) todo.text = data.text; 

        return { success: true };
    },

    // todo_delete (Expect arguments: { id: N })
    todo_delete: (data) => {
        const initialLength = todos.length;
        todos = todos.filter(t => t.id !== data.id);
        
        return { success: todos.length < initialLength };
    }
};

// --- Endpoint MCP Tiêu chuẩn ---
app.post('/api/tool/execute', (req, res) => {
    // Get tool_name and arguments form body, exactly follow the MCP structure
    const { tool_name, arguments } = req.body; 

    if (!tool_name || !toolHandlers[tool_name]) {
        return res.status(404).json({ error: "Tool not found" });
    }

    try {
        const toolResult = toolHandlers[tool_name](arguments || {});
        
        const responseBody = {
            tool_name: tool_name,
            result: toolResult
        };

        // Server return data follow by the MCP structure: { tool_name, result: [...] }
        res.json(responseBody);
        
    } catch (error) {
        console.error(`Error executing tool ${tool_name}:`, error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`🚀 Final MCP Server (Node.js) running at http://localhost:${port}`);
    console.log(`💡 Endpoint: POST http://localhost:3000/api/tool/execute`);
});