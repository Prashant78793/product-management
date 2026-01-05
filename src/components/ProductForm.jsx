import React, { useState, useEffect } from 'react'

function validate(values) {
  const errors = {}
  if (!values.name || !values.name.trim()) errors.name = 'Name is required'
  if (values.price === '' || values.price === null || isNaN(Number(values.price))) errors.price = 'Price is required and must be a number'
  if (!values.category || !values.category.trim()) errors.category = 'Category is required'
  if (values.stock !== '' && values.stock !== null && (isNaN(Number(values.stock)) || Number(values.stock) < 0)) errors.stock = 'Stock must be a non-negative number'
  return errors
}

export default function ProductForm({ initial = null, onAdd, onUpdate, onCancel }) {
  const [values, setValues] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
    image: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) {
      setValues({
        name: initial.name || '',
        price: initial.price ?? '',
        category: initial.category || '',
        stock: initial.stock ?? '',
        description: initial.description || '',
        image: initial.image || '',
        id: initial.id
      })
    }
  }, [initial])

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    const payload = {
      id: values.id,
      name: values.name.trim(),
      price: Number(values.price),
      category: values.category.trim(),
      stock: values.stock === '' ? 0 : Number(values.stock),
      description: values.description.trim(),
      image: values.image ? values.image.trim() : ''
    }

    if (initial) onUpdate && onUpdate(payload)
    else onAdd && onAdd(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-lg font-semibold">{initial ? 'Edit Product' : 'Add Product'}</h2>

      <div>
        <label className="block text-sm font-medium">Name <span className="text-red-500">*</span></label>
        <input name="name" value={values.name} onChange={handleChange} className="mt-1 block w-full rounded-md border px-3 py-2" />
        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-sm font-medium">Price <span className="text-red-500">*</span></label>
          <input name="price" value={values.price} onChange={handleChange} type="number" step="0.01" className="mt-1 block w-full rounded-md border px-3 py-2" />
          {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Category <span className="text-red-500">*</span></label>
          <input name="category" value={values.category} onChange={handleChange} className="mt-1 block w-full rounded-md border px-3 py-2" />
          {errors.category && <p className="text-xs text-red-600 mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Stock</label>
          <input name="stock" value={values.stock} onChange={handleChange} type="number" className="mt-1 block w-full rounded-md border px-3 py-2" />
          {errors.stock && <p className="text-xs text-red-600 mt-1">{errors.stock}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea name="description" value={values.description} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border px-3 py-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Image URL</label>
        <input name="image" value={values.image} onChange={handleChange} className="mt-1 block w-full rounded-md border px-3 py-2" placeholder="https://..." />
        <p className="text-xs text-slate-500 mt-1">Optional. Provide a fully qualified image URL to display.</p>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-md border">Cancel</button>
        <button type="submit" className="px-4 py-2 rounded-md bg-indigo-600 text-white">{initial ? 'Update' : 'Create'}</button>
      </div>
    </form>
  )
}
