import React from 'react'

export default function ProductTable({ products, onEdit, onDelete, theme = 'default' }) {
  const isBlue = theme === 'blue'

  return (
    <div className={`${isBlue ? 'bg-blue-400 text-white' : 'bg-white text-slate-900'} overflow-x-auto rounded-lg border shadow-sm`}>
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Name</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Category</th>
            <th className="px-4 py-3 text-right text-sm font-medium text-slate-600">Price</th>
            <th className="px-4 py-3 text-right text-sm font-medium text-slate-600">Stock</th>
            <th className="px-4 py-3 text-left text-sm font-medium text-slate-600">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 text-sm flex items-center gap-3">
                {p.image && <img src={p.image} alt={p.name} className="w-12 h-8 object-cover rounded" />}
                <div>
                  <div className="font-medium text-slate-900">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.description}</div>
                </div>
              </td>
              <td className="px-4 py-3 text-sm text-slate-700">{p.category}</td>
              <td className="px-4 py-3 text-sm text-right">${p.price.toFixed(2)}</td>
              <td className="px-4 py-3 text-sm text-right">{p.stock ?? 0}</td>
              <td className="px-4 py-3 text-sm">
                <div className="flex gap-2 justify-end">
                  <button onClick={() => onEdit(p)} className="px-3 py-1 rounded-md bg-indigo-600 text-white text-sm">Edit</button>
                  <button onClick={() => onDelete(p.id)} className="px-3 py-1 rounded-md bg-red-600 text-white text-sm">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
