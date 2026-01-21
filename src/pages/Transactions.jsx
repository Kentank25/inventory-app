import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowDownRight,
  ArrowUpRight,
  Save,
  Calendar,
  User,
  FileText,
  Plus,
  Trash2,
  ShoppingCart,
  Truck,
} from "lucide-react";

// --- MOCK DATA ---
const mockProducts = [
  { id: 1, code: "BRG-001", name: "Abate 1 GR" },
  { id: 2, code: "BRG-002", name: "Actellic 500 EC" },
];

const mockSuppliers = [
  { id: 1, name: "PT. BASF INDONESIA" },
  { id: 2, name: "PT. SYNGENTA" },
];

const mockCustomers = [
  { id: 1, name: "Bpk. Adi" },
  { id: 2, name: "PT. Sejahtera" },
];

const Transactions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "in"; // 'in' (Purchase) or 'out' (Sale)

  const setActiveTab = (tab) => {
    setSearchParams({ tab });
  };

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    refNumber: "", // PO Number or DO Number
    partyId: "", // Supplier ID or Customer ID
    topDate: "", // Due Date (For Purchase)
    invoiceNumber: "", // For Sale
    items: [],
  });

  const [currentItem, setCurrentItem] = useState({
    productId: "",
    qty: 1,
    unit: "Pcs",
    price: 0,
  });

  // --- HANDLERS ---
  const handleAddItem = () => {
    if (!currentItem.productId || currentItem.qty <= 0)
      return alert("Item tidak valid!");

    const product = mockProducts.find((p) => p.id == currentItem.productId);
    const newItem = {
      ...currentItem,
      productName: product.name,
      total: currentItem.qty * currentItem.price,
    };

    setFormData({
      ...formData,
      items: [...formData.items, newItem],
    });

    // Reset Current Item
    setCurrentItem({ productId: "", qty: 1, unit: "Pcs", price: 0 });
  };

  const handleRemoveItem = (idx) => {
    const newItems = [...formData.items];
    newItems.splice(idx, 1);
    setFormData({ ...formData, items: newItems });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (formData.items.length === 0) return alert("Pilih minimal 1 barang!");

    alert("Transaksi Berhasil Disimpan! (Mock)");
    console.log("Saved Data:", formData);
  };

  const grandTotal = formData.items.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* HEADER & TABS */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Input Transaksi</h2>
          <p className="text-gray-500 text-sm">
            Catat barang masuk (pembelian) atau keluar (penjualan).
          </p>
        </div>

        <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 inline-flex">
          <button
            onClick={() => setActiveTab("in")}
            className={`px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition ${
              activeTab === "in"
                ? "bg-green-600 text-white shadow-md"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <ArrowDownRight size={18} /> Pembelian
          </button>
          <button
            onClick={() => setActiveTab("out")}
            className={`px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition ${
              activeTab === "out"
                ? "bg-red-600 text-white shadow-md"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <ArrowUpRight size={18} /> Penjualan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFTSIDE: TRANSACTION DETAILS FORM */}
        <div className="lg:col-span-1 space-y-6">
          <div
            className={`p-6 rounded-2xl border shadow-sm ${activeTab === "in" ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"}`}
          >
            <h3
              className={`font-bold text-lg mb-4 flex items-center gap-2 ${activeTab === "in" ? "text-green-800" : "text-red-800"}`}
            >
              {activeTab === "in" ? (
                <Truck size={20} />
              ) : (
                <ShoppingCart size={20} />
              )}
              {activeTab === "in"
                ? "Detail Pembelian (PO)"
                : "Detail Penjualan (SO)"}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  Tanggal Transaksi
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  {activeTab === "in"
                    ? "Nomor PO (Purchase Order)"
                    : "Nomor Surat Jalan (DO)"}
                </label>
                <input
                  type="text"
                  placeholder={
                    activeTab === "in" ? "PO-2024-XXX" : "DO-2024-XXX"
                  }
                  value={formData.refNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, refNumber: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  {activeTab === "in" ? "Supplier" : "Customer"}
                </label>
                <select
                  value={formData.partyId}
                  onChange={(e) =>
                    setFormData({ ...formData, partyId: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none bg-white"
                >
                  <option value="">-- Pilih --</option>
                  {activeTab === "in"
                    ? mockSuppliers.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))
                    : mockCustomers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                </select>
              </div>

              {activeTab === "in" && (
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                    Jatuh Tempo (TOP)
                  </label>
                  <input
                    type="date"
                    value={formData.topDate}
                    onChange={(e) =>
                      setFormData({ ...formData, topDate: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none bg-white"
                  />
                </div>
              )}
            </div>
          </div>

          {/* ADD ITEM FORM */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus size={18} className="text-primary" /> Tambah Barang
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  Pilih Produk
                </label>
                <select
                  value={currentItem.productId}
                  onChange={(e) =>
                    setCurrentItem({
                      ...currentItem,
                      productId: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none bg-white"
                >
                  <option value="">-- Cari Barang --</option>
                  {mockProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.code} - {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                    Qty
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={currentItem.qty}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        qty: Number(e.target.value),
                      })
                    }
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                    Satuan
                  </label>
                  <input
                    type="text"
                    value={currentItem.unit}
                    onChange={(e) =>
                      setCurrentItem({ ...currentItem, unit: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm outline-none"
                    placeholder="Pcs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">
                  Harga Satuan
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
                    Rp
                  </span>
                  <input
                    type="number"
                    value={currentItem.price}
                    onChange={(e) =>
                      setCurrentItem({
                        ...currentItem,
                        price: Number(e.target.value),
                      })
                    }
                    className="w-full border border-gray-300 rounded-xl pl-8 pr-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddItem}
                className="w-full bg-gray-900 hover:bg-black text-white py-2.5 rounded-xl font-bold text-sm transition shadow-lg"
              >
                + Tambah ke Daftar
              </button>
            </div>
          </div>
        </div>

        {/* RIGHTSIDE: ITEMS TABLE */}
        <div className="lg:col-span-2 flex flex-col h-full">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col h-full min-h-[500px]">
            <div className="p-6 border-b border-gray-100 bg-gray-50/30">
              <h3 className="font-bold text-gray-800">Daftar Barang</h3>
            </div>

            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-700 uppercase font-bold text-xs border-b border-gray-100">
                  <tr>
                    <th className="px-6 py-3">Nama Barang</th>
                    <th className="px-6 py-3 text-center">Qty</th>
                    <th className="px-6 py-3 text-right">Harga</th>
                    <th className="px-6 py-3 text-right">Total</th>
                    <th className="px-6 py-3 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {formData.items.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        className="text-center py-10 text-gray-400 italic"
                      >
                        Belum ada barang dipilih.
                      </td>
                    </tr>
                  ) : (
                    formData.items.map((item, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/10">
                        <td className="px-6 py-3 font-medium text-gray-800">
                          {item.productName}
                        </td>
                        <td className="px-6 py-3 text-center">
                          {item.qty} {item.unit}
                        </td>
                        <td className="px-6 py-3 text-right">
                          Rp {item.price.toLocaleString()}
                        </td>
                        <td className="px-6 py-3 text-right font-bold text-gray-900">
                          Rp {item.total.toLocaleString()}
                        </td>
                        <td className="px-6 py-3 text-center">
                          <button
                            onClick={() => handleRemoveItem(idx)}
                            className="text-red-400 hover:text-red-600 transition"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* FOOTER TOTAL */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-right sm:text-left">
                  <p className="text-xs text-gray-500 uppercase font-bold text-right sm:text-left">
                    Total Transaksi
                  </p>
                  <p className="text-3xl font-extrabold text-primary">
                    Rp {grandTotal.toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={handleSave}
                  className="w-full sm:w-auto px-8 py-3 bg-primary hover:bg-blue-800 text-white rounded-xl font-bold shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition transform active:scale-95"
                >
                  <Save size={20} /> Simpan Transaksi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
