import React, { useState, useMemo, useCallback } from 'react'
import './App.css'
import './index.css'
import useDebounce from './hooks/useDebounce'
import ViewToggle from './components/ViewToggle'
import ThemeToggle from './components/ThemeToggle'
import ProductTable from './components/ProductTable'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Aurora Wireless Headphones',
    price: 99.99,
    category: 'Electronics',
    stock: 25,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcR_SmTO96EJkSAXeyrSynnlBpFbMeL2t37NHR1_uRYmYPKf3sKyuq3gwgkao3j0xVXkYXjqKVCXCMGk5A1lcgoDbtimRe_FhVcrfLWQ5BX5A3zPloutptzI3w',
    description: `Aurora Wireless Headphones deliver a premium listening experience with plush memory-foam ear cups, balanced audio tuning, and a noise-isolating design crafted for long sessions. The rechargeable battery supports extended playtime and quick-charge capability, while Bluetooth 5.2 ensures reliable, low-latency connections across devices. Built-in microphone and on-ear controls make hands-free calls and playback management effortless. Lightweight construction and adjustable headband provide a secure, comfortable fit for commuting, remote work, and travel. Aurora is tuned for clarity and natural midrange, making it suitable for music lovers, podcast listeners, and professionals.`
  },
  {
    id: 2,
    name: 'StrideFlex Running Shoes',
    price: 69.5,
    category: 'Footwear',
    stock: 40,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRwY_TFijiOIb5tO8rukVZlkAtomwsgxhGjkOHIQUzByUQvGfcox5yLVNRoZBIax2WqYYpRIX3wYSsWMMomK0lLh1rxohluPZeCwZ9bwmbNy2wQrKjd5JrMY24',
    description: `StrideFlex Running Shoes combine responsive cushioning, breathable engineered mesh, and an adaptive sole geometry to promote a smooth toe-off and stable landing. Developed for both short sprints and longer distances, the midsole foam balances energy return with comfort while the outsole pattern provides dependable traction on pavement and light trails. The heel counter locks the foot in place without restricting natural motion, and reflective accents increase visibility for evening runs. Lightweight and durable, StrideFlex supports everyday training routines and casual wear, delivering a fit that performs without sacrificing comfort.`
  },
  {
    id: 3,
    name: 'HearthStone Ceramic Coffee Mug',
    price: 12.0,
    category: 'Home',
    stock: 120,
    image: 'https://m.media-amazon.com/images/I/61E2NmL2ceL.jpg',
    description: `The HearthStone Ceramic Coffee Mug is crafted from high-quality glazed ceramic with thermal stability and a comfortable ergonomic handle. Designed to hold approximately 350ml, it keeps beverages warm and resists heat transfer so you can enjoy your drink without discomfort. The smooth interior is dishwasher-safe and easy to clean while the exterior glaze is subtly textured for grip. Ideal for drip coffee, tea, or hot chocolate, HearthStone fits most home and office cup holders and complements modern and rustic kitchens alike. Its timeless design makes it a reliable daily companion.`
  },
  {
    id: 4,
    name: 'PulseTrack Smartwatch',
    price: 199.0,
    category: 'Electronics',
    stock: 10,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShGGtR1BCadGJAfFdk17vkc3Nws4uFpJqSM8cGjofOY1hUl4JCtpy9H1QQad_TKVNZUEX1UW98H1wUTwXReE62myJMQr9oK-PPnZidUKOdDWjJBjdUrGLeUw',
    description: `PulseTrack Smartwatch blends fitness tracking, notifications, and versatile daily features into a compact, water-resistant body. It monitors heart rate, sleep stages, and activity metrics while offering customizable workout modes and GPS-assisted runs when paired with a smartphone. The bright, low-power display shows messages, calendar events, and media controls, and the battery life accommodates several days of typical use. With interchangeable bands and an intuitive app, PulseTrack adapts to both casual users and athletes seeking actionable insights. Its combination of style and functionality makes it practical for workouts and everyday wear.`
  },
  {
    id: 5,
    name: 'Ledger Classic Notebook',
    price: 4.5,
    category: 'Stationery',
    stock: 300,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTTprm1E6DUZgyv9yyx50Y_Hm2zq8pGn4UdG_OlHXN-hYxmQkg42CVMXBQdYKtCVe6TMoIYbXxp0le0xobILWseYSmAwKH1wJLmItSCgauniHgkj4daeOvWApFFv14RN_aTKm9Wxw&usqp=CAc',
    description: `Ledger Classic Notebook is a pocket-friendly ruled notebook designed for note-taking, planning, and sketching. It features 80 durable, bleed-resistant pages made from responsibly sourced paper, a flexible yet sturdy cover, and a lay-flat binding that simplifies writing across spreads. The subtle margin guide and lightly ruled lines keep handwriting neat while the compact form factor fits easily into bags and planners. Whether used by students, professionals, or hobbyists, Ledger Classic provides a reliable surface for ideas, to-do lists, and quick sketches with a quality feel at an affordable price.`
  },
  {
    id: 6,
    name: 'HaloDesk LED Lamp',
    price: 29.99,
    category: 'Home',
    stock: 60,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS_BhFxlGqOcaTuJ6OCUr2UuXolEdJ_-ORUC5Tx0XUBaCyufjZxoxP7TWeh3OzGSz_DX_Z0_AEEpsD3E5YJfz4NBg6o6fhqKMLweuyBl7F_MQUJV3GuxhmrdQvHSlcG6vVEn_KU_bU&usqp=CAc',
    description: `HaloDesk LED Lamp offers focused, flicker-free lighting with an adjustable arm and dimmable outputs to suit reading, studying, or detailed tasks. The energy-efficient LED array provides consistent color rendering and minimal heat, while the flexible joint and rotatable head allow precise illumination angles. Built-in touch controls let you cycle through brightness presets and color temperature modes, from warm to cool white. A slender, modern silhouette enhances desktop aesthetics and the stable base supports accessories like phones or small organizers. HaloDesk blends function and design for productive, comfortable workspaces.`
  },
  {
    id: 7,
    name: 'RoverTrail Urban Backpack',
    price: 49.99,
    category: 'Accessories',
    stock: 15,
    image: 'https://lucienbags.com/cdn/shop/files/1760435294258.png?v=1761804677&width=1000',
    description: `RoverTrail Urban Backpack is a water-resistant, thoughtfully organized pack built for commuting and weekend adventures. It includes a padded laptop sleeve, multiple internal pockets for cables and small items, and a front compartment with quick-access organizers. The ergonomic shoulder straps distribute weight comfortably and a ventilated back panel reduces heat buildup during long carries. Durable zippers and reinforced stitching extend longevity while external attachment points let you secure a jacket or bottle. Sleek enough for city use yet rugged enough for light trails, RoverTrail balances utility and style for everyday life.`
  },
  {
    id: 8,
    name: 'Solaris Polarized Sunglasses',
    price: 24.99,
    category: 'Accessories',
    stock: 80,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSsMz72PuAZ8YJer6KUwJXqGoVvVyIVTKaqliIcSqn0aDhV2gVPxtAkVcpt6P5mTnCReEyMnWxaxdOqbOuLQyJ2Wt33vVcQyNRHHaVEjbXRhzBB1e-JCuCC',
    description: `Solaris Polarized Sunglasses combine UV400 protection with polarized lenses to reduce glare and enhance clarity in bright conditions. The lightweight frame and comfortable nose pads make them suitable for extended wear, while a slight wrap design improves peripheral coverage. Ideal for driving, beach days, and outdoor sports, Solaris balances protection with modern styling. The scratch-resistant coating and tempered lens construction ensure durability, and the included soft pouch protects them in bags. Thoughtful design details and reliable optics make Solaris a practical and stylish choice for everyday sun protection.`
  }
  ,
  {
    id: 9,
    name: 'EdgePro Chef Knife Set',
    price: 89.99,
    category: 'Kitchen',
    stock: 50,
    image: 'https://m.media-amazon.com/images/I/61ZTQhUobxL.jpg',
    description: `The EdgePro Chef Knife Set brings professional-grade cutting performance to home kitchens. Each knife in the set is forged from high-carbon stainless steel and hand-honed to a razor edge for precise slicing and effortless chopping. The ergonomic handles provide balance and comfort for prolonged use, while the included wooden block stores blades safely and keeps them accessible. Whether prepping vegetables, trimming meats, or mincing herbs, EdgePro maintains edge retention through everyday tasks. The set is corrosion-resistant and easy to maintain, making it an excellent investment for cooking enthusiasts who value durability and precision.`
  },
  {
    id: 10,
    name: 'NestHome Smart Thermostat',
    price: 149.0,
    category: 'Home',
    stock: 22,
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Nest_Diamond_Thermostat.jpg',
    description: `NestHome Smart Thermostat learns your schedule and adjusts heating or cooling for comfort and energy savings. Its adaptive algorithms predict preferred temperatures and create efficient schedules while the intuitive touchscreen and mobile app let you override or monitor remotely. Compatibility with common HVAC systems and straightforward installation make it accessible to most households. Energy reports provide insights into usage patterns, and smart integrations allow voice control via popular assistants. With modern aesthetics and reliable sensors, NestHome balances usability and efficiency for a smarter, more comfortable home environment.`
  },
  {
    id: 11,
    name: 'ZenFold Yoga Mat',
    price: 34.99,
    category: 'Fitness',
    stock: 120,
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcShdy8F33nAQjRme3iK5FWapDGMeNt36zPzGi_wUsXhYWLW8l7D5lawKgz1D6gJeQMqR1AL58bBFol1pZV_tMW0CVCVQSuprDEd-hD4I5d80Hhi3V_m6iN3knv2tkF0LJJlbk59vw&usqp=CAc',
    description: `ZenFold Yoga Mat offers a cushioned, non-slip surface engineered for stability in poses and comfortable support for joints. Made from eco-conscious materials, the mat features a textured top layer that resists sweat and maintains grip during vigorous practice. At a mid-weight thickness, it balances portability with adequate cushioning for floor work. The mat is easy to roll and comes with a carrying strap, making it suitable for studio classes or home practice. Durable and easy to clean, ZenFold is ideal for beginners and seasoned yogis seeking a reliable daily mat.`
  },
  {
    id: 12,
    name: 'VoltGo Portable Charger 20000mAh',
    price: 39.99,
    category: 'Electronics',
    stock: 75,
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRMxV5vtKL7wO_4N8pVeEWXUMnn8BLtR9579U_sPkeVfvlljbwiojl_895XHZar9YHbrtsTOzauRtT30Xzp5QHuOwnsJJxBHvtR2unF318',
    description: `VoltGo Portable Charger packs 20000mAh into a slim, durable housing to keep phones, tablets, and accessories powered on the go. It supports fast charging via USB-C PD and includes multiple ports so you can charge several devices simultaneously. Intelligent power management prevents overcharging and optimizes output for compatible devices. The compact design slips into backpacks easily, while the matte finish resists fingerprints and scuffs. VoltGo is ideal for travel, remote work, and long days away from outlets, providing reliable backup power when you need it most.`
  },
  {
    id: 13,
    name: 'Orbit Wireless Mouse',
    price: 19.99,
    category: 'Electronics',
    stock: 140,
    image: 'https://m.media-amazon.com/images/I/61xAub7UTHL.jpg',
    description: `Orbit Wireless Mouse features a compact ergonomic shape, precise optical tracking, and long battery life for productive workflows. The plug-and-play USB receiver and Bluetooth pairing provide flexibility across laptops and desktops, while the responsive scroll wheel and programmable buttons help speed routine tasks. A textured grip reduces slip during extended use, and the low-latency wireless connection ensures smooth pointer movement. Orbit is an affordable, reliable choice for students and professionals seeking a simple, comfortable mouse with solid performance.`
  },
  {
    id: 14,
    name: 'TerraPlanter Ceramic Pot',
    price: 22.5,
    category: 'Home',
    stock: 95,
    image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSFVpkzvEeHOSW7OJC9rYtr9RBN4xgBcYYlVx7BUt-cAozikkcEukjbC_IH9C3fDjhF_hfmkwHAVDcHTibntGNzdNjFH-N9GMVgE4i1DOxV',
    description: `TerraPlanter Ceramic Pot is an elegant planter designed to showcase indoor greenery with a minimalist aesthetic. The glazed finish complements a variety of interior styles and the integrated drainage tray helps maintain healthy root conditions. Sized for small to medium houseplants, TerraPlanter features a stable weighted base to prevent tipping and a subtle lip for easy lifting. It’s both decorative and practical, making it a popular choice for windowsills, desks, and shelves where plants add warmth and life to living spaces.`
  },
  {
    id: 15,
    name: 'PulseBeat Bluetooth Speaker',
    price: 59.99,
    category: 'Electronics',
    stock: 33,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ4wXLFZOc1SAjh2NKVMYLWhrOLCbjj2cgYyib8eT-1BsIVKnOZYzlt1LfZYyu6I8TrYfU2WBzcTE_BE2Xnp-rW0-TGwP3sYsN7k1yYXdFKXbIM3x43zWyiXQ',
    description: `PulseBeat Bluetooth Speaker delivers crisp, room-filling sound from a compact chassis with enhanced bass and clear mids. It pairs quickly with phones and tablets, supports hands-free calling, and streams for hours on a single charge. The rugged exterior offers splash resistance for outdoor use, and an auxiliary input ensures compatibility with a wide range of devices. Simple controls on the unit make playback and volume adjustments straightforward, while the included carrying strap aids portability. PulseBeat balances portability and performance for casual listening at home or on the move.`
  },
  {
    id: 16,
    name: 'RapidBoil Electric Kettle',
    price: 44.99,
    category: 'Kitchen',
    stock: 28,
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS2zaEFkR2A_ep3hxG7YORVVIg0U6FbIc_EeBqKRubpTrHPuuoeNVMXRESQMLG9KBUaJKVGUcX1usMdh9IlmrIArkwV3a54AFchKdl6yigAraAgZ_FUwqk9FBc22tl910X38TPkVma8nwc&usqp=CAc',
    description: `RapidBoil Electric Kettle offers quick, energy-efficient boiling with an insulated handle and auto shut-off for safety. The stainless-steel interior prevents flavor transfer, and a removable limescale filter keeps water clean for longer. Its one-touch operation and quick-heat element bring water to a rolling boil in minutes, saving time for busy mornings. The kettle rests on a cordless base for convenient pouring, and the ergonomic spout minimizes drips. RapidBoil is a dependable kitchen appliance for tea lovers, instant meals, and general household use.`
  }
]

function generateId() {
  return Date.now() + Math.floor(Math.random() * 10000)
}

export default function App() {
  // Load products from localStorage when available to persist order/edits
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem('products')
      return raw ? JSON.parse(raw) : SAMPLE_PRODUCTS
    } catch (e) {
      return SAMPLE_PRODUCTS
    }
  })
  const [view, setView] = useState('list') // 'list' or 'card'
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [theme, setTheme] = useState('default') // 'default' or 'blue'

  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  // drag state for reordering in card view
  const [dragId, setDragId] = useState(null)

  const openAddForm = useCallback(() => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }, [])

  const openEditForm = useCallback((product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }, [])

  const closeForm = useCallback(() => {
    setIsFormOpen(false)
    setEditingProduct(null)
  }, [])

  const handleAdd = useCallback((data) => {
    const newProduct = { ...data, id: generateId() }
    setProducts((p) => [newProduct, ...p])
    setIsFormOpen(false)
    setCurrentPage(1)
  }, [])

  const handleUpdate = useCallback((data) => {
    setProducts((prev) => prev.map((p) => (p.id === data.id ? data : p)))
    setIsFormOpen(false)
    setEditingProduct(null)
  }, [])

  const handleDelete = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  // Persist products to localStorage whenever they change
  React.useEffect(() => {
    try { localStorage.setItem('products', JSON.stringify(products)) } catch (e) {}
  }, [products])

  const filtered = useMemo(() => {
    const q = (debouncedQuery || '').trim().toLowerCase()
    if (!q) return products
    return products.filter((p) => p.name.toLowerCase().includes(q))
  }, [products, debouncedQuery])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  // Keep page in bounds when products change (do not set state during render)
  React.useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, currentPage])

  // Drag & drop handlers for card reordering
  const handleDragStart = (e, id) => {
    setDragId(id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDropOn = (e, targetId) => {
    e.preventDefault()
    if (dragId == null) return
    if (dragId === targetId) return setDragId(null)

    setProducts((prev) => {
      const items = [...prev]
      const from = items.findIndex((i) => i.id === dragId)
      const to = items.findIndex((i) => i.id === targetId)
      if (from === -1 || to === -1) return prev
      const [moved] = items.splice(from, 1)
      items.splice(to, 0, moved)
      return items
    })

    setDragId(null)
  }

  const handleSearchChange = (e) => {
    setQuery(e.target.value)
    setCurrentPage(1)
  }

  return (
    <div className={`min-h-screen p-4 md:p-8 ${theme === 'blue' ? 'bg-blue-400 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 z-50">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold">Product Management Dashboard</h1>
            <p className="text-sm text-slate-500">Manage your in-memory product catalog — responsive and accessible.</p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:flex-none">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <input
                  aria-label="Search products by name"
                  placeholder="Search products..."
                  value={query}
                  onChange={handleSearchChange}
                  className="w-full md:w-64 rounded-md border border-slate-200 bg-white py-2 px-3 text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </label>
            </div>

            <ViewToggle view={view} setView={setView} />
            <ThemeToggle theme={theme} setTheme={setTheme} />

            <button
              onClick={openAddForm}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${theme==='blue' ? 'bg-blue-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
            >
              Add Product
            </button>
          </div>
        </header>

        <main>
          {products.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center">
              <p className="text-lg font-medium">No products yet</p>
              <p className="text-sm text-slate-500 mb-4">Add your first product to get started.</p>
              <button onClick={openAddForm} className="bg-indigo-600 text-white px-4 py-2 rounded-md">Add Product</button>
            </div>
          ) : (
            <>
              {filtered.length === 0 ? (
                <div className="rounded-lg border border-slate-200 p-6 text-center">
                  <p className="text-lg font-medium">No results found</p>
                  <p className="text-sm text-slate-500">Try a different search term.</p>
                </div>
              ) : (
                <>
                  {view === 'list' ? (
                    <ProductTable products={paginated} onEdit={openEditForm} onDelete={handleDelete} theme={theme} />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {paginated.map((p) => (
                        <div key={p.id} draggable onDragStart={(e) => handleDragStart(e, p.id)} onDragOver={handleDragOver} onDrop={(e) => handleDropOn(e, p.id)}>
                          <ProductCard product={p} onEdit={() => openEditForm(p)} onDelete={() => handleDelete(p.id)} theme={theme} />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between">
                    <div className="text-sm text-slate-600">Showing {Math.min((currentPage - 1) * pageSize + 1, total)} - {Math.min(currentPage * pageSize, total)} of {total}</div>
                    <Pagination current={currentPage} totalPages={totalPages} onChange={setCurrentPage} />
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={closeForm} />
          <div className={`relative w-full max-w-2xl rounded-lg shadow-lg p-6 ${theme === 'blue' ? 'bg-blue-500 text-white' : 'bg-white text-slate-900'}`}>
            <ProductForm
              initial={editingProduct}
              onCancel={closeForm}
              onAdd={handleAdd}
              onUpdate={handleUpdate}
            />
          </div>
        </div>
      )}
    </div>
  )
}
