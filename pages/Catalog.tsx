import React, { useState } from 'react';
import { Category, Bike, BikeSpecs } from '../types';
import { Plus, X, ShoppingCart, Check, Info, Edit2, Trash2, Save, Image as ImageIcon } from 'lucide-react';

interface CatalogProps {
  products: Bike[];
  addToCart: (bike: Bike) => void;
  onAddProduct: (bike: Bike) => void;
  onUpdateProduct: (bike: Bike) => void;
  onDeleteProduct: (id: string) => void;
}

const emptyBike: Bike = {
  id: '',
  brand: '',
  model: '',
  name: '',
  price: 0,
  category: Category.MTB,
  images: [''],
  description: '',
  specs: {
    frame: '',
    brakes: '',
    gears: '',
    size: ''
  }
};

const Catalog: React.FC<CatalogProps> = ({ products, addToCart, onAddProduct, onUpdateProduct, onDeleteProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  
  // Modal states
  const [viewBike, setViewBike] = useState<Bike | null>(null); // For details view
  const [editingBike, setEditingBike] = useState<Bike | null>(null); // For add/edit form
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredBikes = selectedCategory === 'All' 
    ? products 
    : products.filter(bike => bike.category === selectedCategory);

  // --- Handlers ---

  const openDetailModal = (bike: Bike) => {
    setViewBike(bike);
    setActiveImageIndex(0);
  };

  const openAddModal = () => {
    // Create a fresh empty bike with a unique ID
    setEditingBike({
      ...emptyBike,
      id: Date.now().toString(),
      images: ['https://images.unsplash.com/photo-1485965120184-e224f723d621?auto=format&fit=crop&w=800&q=80'] // Default placeholder
    });
  };

  const openEditModal = (bike: Bike, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening detail modal
    setEditingBike({ ...bike });
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      onDeleteProduct(id);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBike) return;

    const isNew = !products.find(p => p.id === editingBike.id);
    
    if (isNew) {
      onAddProduct(editingBike);
    } else {
      onUpdateProduct(editingBike);
    }
    setEditingBike(null);
  };

  // Helper to update nested specs or main fields
  const updateField = (field: keyof Bike, value: any) => {
    if (editingBike) {
      setEditingBike({ ...editingBike, [field]: value });
    }
  };

  const updateSpec = (field: keyof BikeSpecs, value: string) => {
    if (editingBike) {
      setEditingBike({
        ...editingBike,
        specs: { ...editingBike.specs, [field]: value }
      });
    }
  };

  const updateImage = (index: number, value: string) => {
    if (editingBike) {
      const newImages = [...editingBike.images];
      newImages[index] = value;
      setEditingBike({ ...editingBike, images: newImages });
    }
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-secondary mb-2">Nuestras Bicicletas</h1>
            <p className="text-gray-500">Administra y explora nuestro catálogo premium.</p>
          </div>
          
          <button 
            onClick={openAddModal}
            className="bg-primary hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 shadow-lg transition-transform transform hover:scale-105"
          >
            <Plus size={20} /> Agregar Bicicleta
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === 'All' 
                  ? 'bg-secondary text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              Todas
            </button>
            {Object.values(Category).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat 
                    ? 'bg-secondary text-white shadow-md' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
        </div>

        {/* Grid */}
        {filteredBikes.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl">No hay bicicletas en esta categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBikes.map((bike) => (
              <div key={bike.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col relative">
                
                {/* Admin Controls Overlay */}
                <div className="absolute top-4 left-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => openEditModal(bike, e)}
                    className="bg-white/90 p-2 rounded-full shadow-sm text-blue-600 hover:bg-blue-50"
                    title="Editar"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={(e) => handleDelete(bike.id, e)}
                    className="bg-white/90 p-2 rounded-full shadow-sm text-red-600 hover:bg-red-50"
                    title="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Card Image */}
                <div className="relative overflow-hidden h-64 bg-gray-100 cursor-pointer" onClick={() => openDetailModal(bike)}>
                  <img 
                    src={bike.images[0]} 
                    alt={bike.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur text-secondary text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wide z-10">
                    {bike.category}
                  </span>
                </div>
                
                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-2">
                    <h3 className="text-xl font-bold text-secondary leading-tight">{bike.model}</h3>
                    <p className="text-sm text-gray-500">{bike.brand}</p>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">{bike.description}</p>
                  
                  {/* Mini Specs */}
                  <div className="flex flex-wrap gap-2 mb-6 text-xs text-gray-500">
                    <span className="bg-gray-100 px-2 py-1 rounded">{bike.specs.size}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{bike.specs.gears.split(' ')[0]}...</span>
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-2xl font-bold text-primary">${bike.price.toLocaleString()}</span>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => openDetailModal(bike)}
                        className="p-2 text-gray-400 hover:text-secondary hover:bg-gray-100 rounded-full transition-colors"
                        title="Ver Detalles"
                      >
                        <Info size={24} />
                      </button>
                      <button 
                        onClick={() => addToCart(bike)}
                        className="bg-secondary text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-emerald-900 transition-colors shadow-md"
                      >
                        <ShoppingCart size={18} /> <span className="hidden sm:inline">Agregar</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* --- VIEW DETAILS MODAL --- */}
      {viewBike && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setViewBike(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row">
            <button onClick={() => setViewBike(null)} className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white p-2 rounded-full text-gray-800 transition-colors">
              <X size={24} />
            </button>

            <div className="w-full md:w-1/2 bg-gray-100 p-6 flex flex-col gap-4">
              <div className="aspect-square rounded-xl overflow-hidden bg-white shadow-inner">
                <img src={viewBike.images[activeImageIndex]} alt={viewBike.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {viewBike.images.map((img, idx) => img && (
                  <button 
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx ? 'border-primary ring-2 ring-primary/30' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full md:w-1/2 p-8 flex flex-col">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-primary font-bold text-sm uppercase tracking-wider">{viewBike.brand}</span>
                  <span className="text-gray-300">|</span>
                  <span className="text-gray-500 text-sm">{viewBike.category}</span>
                </div>
                <h2 className="text-3xl font-bold text-secondary mb-2">{viewBike.model}</h2>
                <p className="text-gray-500 text-lg">{viewBike.name}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-3xl font-bold text-primary mb-4">${viewBike.price.toLocaleString()}</h3>
                <p className="text-gray-600 leading-relaxed">{viewBike.description}</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-8 border border-gray-100">
                <h4 className="font-bold text-secondary mb-4 flex items-center gap-2"><Info size={18} /> Especificaciones</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div><span className="block text-gray-400 text-xs uppercase mb-1">Cuadro</span><span className="font-medium">{viewBike.specs.frame}</span></div>
                  <div><span className="block text-gray-400 text-xs uppercase mb-1">Talla</span><span className="font-medium">{viewBike.specs.size}</span></div>
                  <div><span className="block text-gray-400 text-xs uppercase mb-1">Cambios</span><span className="font-medium">{viewBike.specs.gears}</span></div>
                  <div><span className="block text-gray-400 text-xs uppercase mb-1">Frenos</span><span className="font-medium">{viewBike.specs.brakes}</span></div>
                </div>
              </div>

              <div className="mt-auto">
                <button 
                  onClick={() => { addToCart(viewBike); setViewBike(null); }}
                  className="w-full bg-secondary hover:bg-emerald-900 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all"
                >
                  <ShoppingCart size={24} /> Agregar al Carrito
                </button>
                <p className="text-center text-xs text-gray-400 mt-4 flex items-center gap-1 justify-center"><Check size={14} className="text-green-500" /> Stock disponible</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- EDIT/ADD FORM MODAL --- */}
      {editingBike && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setEditingBike(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col">
            
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-secondary">
                {products.find(p => p.id === editingBike.id) ? 'Editar Bicicleta' : 'Agregar Nueva Bicicleta'}
              </h2>
              <button onClick={() => setEditingBike(null)} className="text-gray-400 hover:text-gray-800"><X size={24} /></button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
              
              {/* Basic Info Section */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Marca</label>
                  <input required type="text" value={editingBike.brand} onChange={e => updateField('brand', e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                  <input required type="text" value={editingBike.model} onChange={e => updateField('model', e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo (Display)</label>
                  <input required type="text" value={editingBike.name} onChange={e => updateField('name', e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none" placeholder="Ej: Summit Explorer X1 - Edición 2024" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Precio ($)</label>
                  <input required type="number" min="0" value={editingBike.price} onChange={e => updateField('price', Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <select value={editingBike.category} onChange={e => updateField('category', e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none">
                    {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                  <textarea required rows={3} value={editingBike.description} onChange={e => updateField('description', e.target.value)} className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary outline-none" />
                </div>
              </div>

              {/* Specs Section */}
              <div className="bg-gray-50 p-4 rounded-xl border">
                <h3 className="font-bold text-secondary mb-3 flex items-center gap-2"><Info size={16}/> Especificaciones Técnicas</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Cuadro</label>
                    <input type="text" value={editingBike.specs.frame} onChange={e => updateSpec('frame', e.target.value)} className="w-full border rounded px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Talla</label>
                    <input type="text" value={editingBike.specs.size} onChange={e => updateSpec('size', e.target.value)} className="w-full border rounded px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Cambios</label>
                    <input type="text" value={editingBike.specs.gears} onChange={e => updateSpec('gears', e.target.value)} className="w-full border rounded px-3 py-2 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Frenos</label>
                    <input type="text" value={editingBike.specs.brakes} onChange={e => updateSpec('brakes', e.target.value)} className="w-full border rounded px-3 py-2 text-sm" />
                  </div>
                </div>
              </div>

              {/* Images Section */}
              <div>
                 <h3 className="font-bold text-secondary mb-3 flex items-center gap-2"><ImageIcon size={16}/> Imágenes (URLs)</h3>
                 <div className="space-y-2">
                    {[0, 1, 2].map(idx => (
                      <div key={idx} className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder={`URL Imagen ${idx + 1} ${idx === 0 ? '(Principal)' : ''}`}
                          value={editingBike.images[idx] || ''} 
                          onChange={e => updateImage(idx, e.target.value)}
                          className="flex-1 border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                        {editingBike.images[idx] && (
                          <img src={editingBike.images[idx]} alt="preview" className="w-10 h-10 object-cover rounded border" />
                        )}
                      </div>
                    ))}
                 </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t flex justify-end gap-3">
                <button type="button" onClick={() => setEditingBike(null)} className="px-6 py-3 rounded-lg font-semibold text-gray-600 hover:bg-gray-100">Cancelar</button>
                <button type="submit" className="px-8 py-3 rounded-lg font-bold bg-primary hover:bg-emerald-700 text-white shadow-lg flex items-center gap-2">
                  <Save size={18} /> Guardar Producto
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;