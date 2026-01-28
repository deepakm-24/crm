
import React, { useState } from 'react';
import { CRMTask, TaskPriority } from '../types';
import { Plus, CheckCircle2, Circle, Trash2, X, Calendar } from 'lucide-react';

interface TasksManagementProps {
  tasks: CRMTask[];
  onAddTask: (task: CRMTask) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TasksManagement: React.FC<TasksManagementProps> = ({ tasks, onAddTask, onToggleTask, onDeleteTask }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', dueDate: '', priority: 'Medium' as TaskPriority });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTask({
      ...newTask,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Pending',
      assignedTo: 'Me'
    });
    setNewTask({ title: '', dueDate: '', priority: 'Medium' });
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Tasks</h2>
          <p className="text-sm text-[#6B7280]">Stay on top of your follow-ups.</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="h-9 px-4 bg-[#111827] text-white rounded-md text-sm font-medium hover:bg-black transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Task
        </button>
      </div>

      <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden shadow-sm">
        <div className="divide-y divide-[#E5E7EB]">
          {tasks.length === 0 ? (
            <div className="py-12 text-center text-gray-400">No tasks found. Add one to get started!</div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="flex items-center justify-between p-4 hover:bg-[#F9FAFB] transition-colors group">
                <div className="flex items-center gap-4">
                  <button onClick={() => onToggleTask(task.id)} className="text-[#9CA3AF] hover:text-[#2563EB] transition-colors">
                    {task.status === 'Completed' ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <Circle className="w-5 h-5" />}
                  </button>
                  <div>
                    <p className={`text-sm font-medium ${task.status === 'Completed' ? 'line-through text-gray-400' : 'text-[#111827]'}`}>{task.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                       <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${
                         task.priority === 'High' ? 'bg-red-50 text-red-600' : 
                         task.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-gray-50 text-gray-600'
                       }`}>
                         {task.priority}
                       </span>
                       <span className="text-[11px] text-[#6B7280] flex items-center gap-1">
                         <Calendar className="w-3 h-3" />
                         {task.dueDate}
                       </span>
                    </div>
                  </div>
                </div>
                <button onClick={() => onDeleteTask(task.id)} className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-[#E5E7EB] shadow-xl max-w-md w-full">
            <div className="px-6 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-sm font-semibold">Add Task</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-[#9CA3AF] hover:text-[#111827]"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <div>
                  <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Task Title</label>
                  <input required type="text" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} />
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Due Date</label>
                    <input required type="date" className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newTask.dueDate} onChange={e => setNewTask({...newTask, dueDate: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#6B7280] uppercase tracking-widest mb-1">Priority</label>
                    <select className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-md px-3 py-2 text-sm" value={newTask.priority} onChange={e => setNewTask({...newTask, priority: e.target.value as TaskPriority})}>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
               </div>
               <div className="pt-4 flex gap-3">
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 h-9 border border-[#E5E7EB] text-sm font-medium rounded-md">Cancel</button>
                  <button type="submit" className="flex-1 h-9 bg-[#111827] text-white text-sm font-medium rounded-md">Save Task</button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksManagement;
