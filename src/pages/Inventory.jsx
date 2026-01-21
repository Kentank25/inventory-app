import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Plus,
  Save,
  Trash2,
  Calendar,
  User,
  ArrowUpRight,
  ArrowDownRight,
  History,
  Package,
  AlertCircle,
  ShoppingCart,
  FileText,
  Search,
  Filter,
} from "lucide-react";

// --- DATA DUMMY (Shared with MasterData concept) ---
const mockItems = [
  {
    id: 1,
    code: "BRG-001",
    name: "Abate 1 GR",
    tradeName: "Abate Home 1 Gr",
    activeIngredient: "Temefos 1%",
    initialStock: 100,
    unit: "Kg",
    packaging: "Pail 25 Kg",
  },
  {
    id: 2,
    code: "BRG-002",
    name: "Actellic 500 EC",
    tradeName: "Actellic 500 EC",
    activeIngredient: "Pirimifos Metil",
    initialStock: 50,
    unit: "Liter",
    packaging: "Botol 1 Liter",
  },
];

// Mock Inventory Movements (Kartu Stok)
const mockMovements = [
  {
    id: 1,
    date: "2024-06-01",
    type: "IN",
    ref: "PO-001",
    productId: 1,
    qty: 100,
    balance: 100,
    desc: "Saldo Awal / Pembelian",
  },
  {
    id: 2,
    date: "2024-06-05",
    type: "OUT",
    ref: "DO-001",
    productId: 1,
    qty: 10,
    balance: 90,
    desc: "Penjualan ke Bpk Adi",
  },
  {
    id: 3,
    date: "2024-06-06",
    type: "OUT",
    ref: "DO-002",
    productId: 1,
    qty: 5,
    balance: 85,
    desc: "Penjualan Umum",
  },
];

const Inventory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const getTabFromUrl = () =>
    new URLSearchParams(location.search).get("tab") || "summary";
  const activeTab = getTabFromUrl();

  const [items, setItems] = useState(mockItems);
  const [movements, setMovements] = useState(mockMovements);
  const [searchQuery, setSearchQuery] = useState("");

  // --- LOGIC ---
  const getStockData = () => {
    // In a real app, this would query the DB. Here we just mock it.
    return items.map((item) => {
      // Calculate based on movements
      const itemMovements = movements.filter((m) => m.productId === item.id);
      const inQty = itemMovements
        .filter((m) => m.type === "IN")
        .reduce((sum, m) => sum + m.qty, 0);
      const outQty = itemMovements
        .filter((m) => m.type === "OUT")
        .reduce((sum, m) => sum + m.qty, 0);

      // Assumes initialStock is already accounted for in movements for simplicity in this view
      // Or simply: Final Stock = (All IN) - (All OUT)

      // For this mock, let's just use the last balance or initial
      const lastMov = itemMovements[itemMovements.length - 1];
      const finalStock = lastMov ? lastMov.balance : item.initialStock;

      return { ...item, in: inQty, out: outQty, finalStock: finalStock };
    });
  };

  const stockData = getStockData().filter(
    (i) =>
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.code.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleTabChange = (tabName) => {
    navigate(`/inventory?tab=${tabName}`);
  };

  // --- RENDERERS ---

  // 1. STOCK SUMMARY TABLE
  const RenderStockTable = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden w-full">
      <div className="p-4 border-b border-gray-100 flex gap-4 bg-gray-50/50">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            type="text"
            placeholder="Cari barang..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600 min-w-[800px]">
          <thead className="bg-gray-50 text-gray-700 uppercase font-bold text-xs border-b border-gray-200">
            <tr>
              <th className="px-6 py-4">Barang</th>
              <th className="px-6 py-4">Detail</th>
              <th className="px-6 py-4 text-center">Satuan</th>
              <th className="px-6 py-4 text-center text-green-600">
                Total Masuk
              </th>
              <th className="px-6 py-4 text-center text-red-600">
                Total Keluar
              </th>
              <th className="px-6 py-4 text-center bg-blue-50/30 text-gray-800">
                Sisa Stok
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {stockData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <span className="font-bold text-gray-800 block">
                    {item.name}
                  </span>
                  <span className="text-xs text-gray-400 font-mono">
                    {item.code}
                  </span>
                </td>
                <td className="px-6 py-4 text-xs">
                  <div className="text-gray-500">
                    <span className="font-semibold">Dagang:</span>{" "}
                    {item.tradeName}
                  </div>
                  <div className="text-gray-500">
                    <span className="font-semibold">Aktif:</span>{" "}
                    {item.activeIngredient}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs px">
                    {item.packaging || item.unit} ({item.unit})
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-green-600">
                  +{item.in}
                </td>
                <td className="px-6 py-4 text-center text-red-600">
                  -{item.out}
                </td>
                <td className="px-6 py-4 text-center font-bold text-lg bg-blue-50/30 text-primary">
                  {item.finalStock}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // 2. MOVEMENT HISTORY (KARTU STOK)
  const RenderHistoryTable = () => {
    // Join movements with item info
    const enrichedMovements = movements.map((m) => {
      const item = items.find((i) => i.id === m.productId);
      return {
        ...m,
        itemName: item?.name,
        itemCode: item?.code,
        unit: item?.unit,
      };
    });

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden w-full">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h3 className="font-bold text-gray-700">
            Kartu Stok (Log Perubahan)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 uppercase font-bold text-xs border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Referensi</th>
                <th className="px-6 py-4">Barang</th>
                <th className="px-6 py-4 text-center">Tipe</th>
                <th className="px-6 py-4 text-right">Qty</th>
                <th className="px-6 py-4 text-center">Saldo</th>
                <th className="px-6 py-4">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {enrichedMovements.map((mov) => (
                <tr key={mov.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-xs font-mono">{mov.date}</td>
                  <td className="px-6 py-4 font-bold text-xs bg-gray-50 rounded w-fit">
                    {mov.ref}
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-800">
                      {mov.itemName}
                    </div>
                    <div className="text-xs text-gray-400">{mov.itemCode}</div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold ${
                        mov.type === "IN"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {mov.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-bold">
                    {mov.type === "IN" ? "+" : "-"}
                    {mov.qty}
                  </td>
                  <td className="px-6 py-4 text-center font-bold text-blue-600 bg-blue-50/10">
                    {mov.balance}
                  </td>
                  <td className="px-6 py-4 text-gray-500 italic text-xs">
                    {mov.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* HEADER PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Inventaris & Stok
          </h2>
          <p className="text-gray-500 text-sm">
            Monitoring stok masuk, keluar, dan riwayat pergerakan barang.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/transactions?tab=in")}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm"
          >
            <ArrowDownRight size={18} /> Barang Masuk
          </button>
          <button
            onClick={() => navigate("/transactions?tab=out")}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm"
          >
            <ArrowUpRight size={18} /> Barang Keluar
          </button>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-200">
        {[
          { id: "summary", label: "Ringkasan Stok", icon: Package },
          { id: "history", label: "Kartu Stok (Log)", icon: History },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2.5 rounded-t-xl text-sm font-bold flex items-center gap-2 transition border-b-2 ${
              activeTab === tab.id
                ? "border-primary text-primary bg-blue-50/50"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT AREA */}
      <div className="min-h-[400px]">
        {activeTab === "summary" && <RenderStockTable />}
        {activeTab === "history" && <RenderHistoryTable />}
      </div>
    </div>
  );
};

export default Inventory;
