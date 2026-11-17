import React, { useState } from 'react';
import './App.css';

interface SupplyItem {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  supplier: string;
}

function App() {
  const [supplies, setSupplies] = useState<SupplyItem[]>([
    {
      id: 1,
      name: "Premium Bed Linens",
      category: "Bedding",
      quantity: 150,
      unit: "sets",
      price: 45.99,
      supplier: "Luxury Textiles Inc."
    },
    {
      id: 2,
      name: "Organic Bath Towels",
      category: "Bathroom",
      quantity: 200,
      unit: "pieces",
      price: 12.50,
      supplier: "Eco Comfort Co."
    },
    {
      id: 3,
      name: "Mini Shampoo Bottles",
      category: "Amenities",
      quantity: 500,
      unit: "bottles",
      price: 2.25,
      supplier: "Hotel Essentials Ltd."
    }
  ]);

  const [newItem, setNewItem] = useState<Omit<SupplyItem, 'id'>>({
    name: '',
    category: '',
    quantity: 0,
    unit: '',
    price: 0,
    supplier: ''
  });

  const addSupplyItem = () => {
    if (newItem.name && newItem.category && newItem.quantity > 0) {
      const item: SupplyItem = {
        ...newItem,
        id: Math.max(...supplies.map(s => s.id)) + 1
      };
      setSupplies([...supplies, item]);
      setNewItem({
        name: '',
        category: '',
        quantity: 0,
        unit: '',
        price: 0,
        supplier: ''
      });
    }
  };

  const removeItem = (id: number) => {
    setSupplies(supplies.filter(item => item.id !== id));
  };

  const totalValue = supplies.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🏨 Hotel Supply Management</h1>
        <p>Manage your hotel supplies efficiently</p>
      </header>

      <main className="App-main">
        <div className="dashboard">
          <div className="stats-card">
            <h3>Total Items</h3>
            <p className="stat-number">{supplies.length}</p>
          </div>
          <div className="stats-card">
            <h3>Total Value</h3>
            <p className="stat-number">${totalValue.toFixed(2)}</p>
          </div>
          <div className="stats-card">
            <h3>Categories</h3>
            <p className="stat-number">{new Set(supplies.map(s => s.category)).size}</p>
          </div>
        </div>

        <div className="add-item-section">
          <h2>Add New Supply Item</h2>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Item Name"
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Category"
              value={newItem.category}
              onChange={(e) => setNewItem({...newItem, category: e.target.value})}
            />
            <input
              type="number"
              placeholder="Quantity"
              value={newItem.quantity}
              onChange={(e) => setNewItem({...newItem, quantity: parseInt(e.target.value) || 0})}
            />
            <input
              type="text"
              placeholder="Unit (pieces, sets, etc.)"
              value={newItem.unit}
              onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
            />
            <input
              type="number"
              step="0.01"
              placeholder="Price per unit"
              value={newItem.price}
              onChange={(e) => setNewItem({...newItem, price: parseFloat(e.target.value) || 0})}
            />
            <input
              type="text"
              placeholder="Supplier"
              value={newItem.supplier}
              onChange={(e) => setNewItem({...newItem, supplier: e.target.value})}
            />
          </div>
          <button onClick={addSupplyItem} className="add-button">
            Add Item
          </button>
        </div>

        <div className="supplies-list">
          <h2>Current Supplies</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Price</th>
                  <th>Supplier</th>
                  <th>Total Value</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {supplies.map(item => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>{item.unit}</td>
                    <td>${item.price}</td>
                    <td>{item.supplier}</td>
                    <td>${(item.quantity * item.price).toFixed(2)}</td>
                    <td>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="remove-button"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
