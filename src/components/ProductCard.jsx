import React from 'react'

export default function ProductCard({ product, onEdit, onDelete, theme = 'default' }) {
  const isBlue = theme === 'blue'

  return (
    <article className={`${isBlue ? 'bg-blue-400 text-white' : 'bg-white text-slate-900'} rounded-lg border shadow-sm p-0 overflow-hidden flex flex-col`}> 
      {product.image && (
        <div className="w-full h-40 sm:h-44 lg:h-48 overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className={`text-sm ${isBlue ? 'text-blue-100/90' : 'text-slate-500'} mt-1`}>{product.category}</p>
          {product.description && <p className={`mt-3 text-sm ${isBlue ? 'text-blue-50/90' : 'text-slate-700'}`}>{product.description}</p>}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className={`text-sm ${isBlue ? 'text-blue-100/90' : 'text-slate-600'}`}>Price</div>
            <div className="font-medium">${product.price.toFixed(2)}</div>
          </div>
          <div>
            <div className={`text-sm ${isBlue ? 'text-blue-100/90' : 'text-slate-600'}`}>Stock</div>
            <div className="font-medium">{product.stock ?? 0}</div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button onClick={onEdit} className={`flex-1 px-3 py-2 rounded-md text-sm ${isBlue ? 'bg-white text-blue-600' : 'bg-indigo-600 text-white'}`}>Edit</button>
          <button onClick={onDelete} className="flex-1 px-3 py-2 bg-red-600 text-white rounded-md text-sm">Delete</button>
        </div>
      </div>
    </article>
  )
}
