import React, { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Filter,
  Box,
  Users,
  List,
  X,
  Phone,
  MapPin,
  Package,
  Building2,
  Truck,
  Mail,
} from "lucide-react";

// --- DATA DUMMY (Based on Excel & ERD) ---
const initialProducts = [
  {
    id: 1,
    code: "BRG-001",
    name: "Abate 1 GR",
    tradeName: "Abate Home 1 Gr",
    activeIngredient: "Temefos 1%",
    brandHolder: "PT. BASF INDONESIA",
    category: "Insektisida",
    unit: "Kg",
    packaging: "Pail 25 Kg",
    buyPrice: 0,
    sellPrice: 0,
    stock: 100,
    status: "Aktif",
  },
  {
    id: 2,
    code: "BRG-002",
    name: "Actellic 500 EC",
    tradeName: "Actellic 500 EC",
    activeIngredient: "Pirimifos Metil",
    brandHolder: "Syngenta",
    category: "Insektisida",
    unit: "Liter",
    packaging: "Botol 1 Liter",
    buyPrice: 0,
    sellPrice: 0,
    stock: 50,
    status: "Aktif",
  },
];

const initialCustomers = [
  {
    id: 1,
    name: "ADI, bpk",
    address: "Jl. Merdeka No. 1",
    phone: "08123456789",
    email: "adi@email.com",
    contactPerson: "Pak Adi",
    status: "Aktif",
  },
  {
    id: 2,
    name: "PT. SEJAHTERA",
    address: "Kawasan Industri A",
    phone: "021-555666",
    email: "procurement@sejahtera.com",
    contactPerson: "Ibu Siska",
    status: "Aktif",
  },
];

const initialSuppliers = [
  {
    id: 1,
    name: "PT. BASF INDONESIA",
    address: "Jakarta",
    phone: "021-123456",
    email: "info@basf.com",
    contactPerson: "Sales Dept",
    status: "Aktif",
  },
  {
    id: 2,
    name: "PT. SYNGENTA",
    address: "Jakarta",
    phone: "021-654321",
    email: "sales@syngenta.com",
    contactPerson: "Budi",
    status: "Aktif",
  },
];

const MasterData = () => {
  // --- STATE ---
  // Active Tab: 'products' | 'customers' | 'suppliers'
  const [activeTab, setActiveTab] = useState("products");
  const [viewMode, setViewMode] = useState("list"); // 'list' | 'grid'
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");

  // Data State
  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [suppliers, setSuppliers] = useState(initialSuppliers);

  const [formData, setFormData] = useState({});

  useEffect(() => {
    setSearchQuery("");
    setFormData({});
  }, [activeTab]);

  // --- HANDLERS ---
  const handleOpenModal = (mode, data = null) => {
    setModalMode(mode);
    if (mode === "edit" && data) {
      setFormData(data);
    } else {
      // Reset Default Values
      if (activeTab === "products")
        setFormData({
          code: "",
          name: "",
          tradeName: "",
          activeIngredient: "",
          brandHolder: "",
          category: "Umum",
          unit: "",
          packaging: "",
          buyPrice: 0,
          sellPrice: 0,
          stock: 0,
          status: "Aktif",
        });
      if (activeTab === "customers" || activeTab === "suppliers")
        setFormData({
          name: "",
          address: "",
          phone: "",
          email: "",
          contactPerson: "",
          status: "Aktif",
        });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Nama wajib diisi!");

    const updateList = (currentList, setList) => {
      if (modalMode === "create")
        setList([...currentList, { ...formData, id: Date.now() }]);
      else
        setList(
          currentList.map((item) =>
            item.id === formData.id ? formData : item,
          ),
        );
    };

    if (activeTab === "products") updateList(products, setProducts);
    if (activeTab === "customers") updateList(customers, setCustomers);
    if (activeTab === "suppliers") updateList(suppliers, setSuppliers);

    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Yakin hapus data ini?")) return;
    if (activeTab === "products")
      setProducts(products.filter((i) => i.id !== id));
    if (activeTab === "customers")
      setCustomers(customers.filter((t) => t.id !== id));
    if (activeTab === "suppliers")
      setSuppliers(suppliers.filter((t) => t.id !== id));
  };

  const getFilteredData = () => {
    const q = searchQuery.toLowerCase();
    if (activeTab === "products")
      return products.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.code.toLowerCase().includes(q) ||
          i.tradeName?.toLowerCase().includes(q),
      );
    if (activeTab === "customers")
      return customers.filter((t) => t.name.toLowerCase().includes(q));
    if (activeTab === "suppliers")
      return suppliers.filter((t) => t.name.toLowerCase().includes(q));
    return [];
  };

  const data = getFilteredData();

  // --- UI COMPONENTS ---
  const StatusBadge = ({ status }) => (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
        status === "Aktif"
          ? "bg-green-50 text-green-600 border-green-200"
          : "bg-gray-50 text-gray-500 border-gray-200"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${status === "Aktif" ? "bg-green-500" : "bg-gray-400"}`}
      ></span>
      {status}
    </span>
  );

  // --- LIST VIEW RENDERER ---
  const RenderListView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 w-full overflow-hidden flex flex-col">
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left text-sm text-gray-600 min-w-full">
          <thead className="bg-gray-50 text-gray-700 uppercase font-bold text-xs border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 w-12 text-center">No</th>

              {activeTab === "products" && (
                <>
                  <th className="px-6 py-4">Produk Utama</th>
                  <th className="px-6 py-4">Detail Teknis</th>
                  <th className="px-6 py-4">Kemasan</th>
                  <th className="px-6 py-4 text-center">Stok</th>
                </>
              )}

              {(activeTab === "customers" || activeTab === "suppliers") && (
                <>
                  <th className="px-6 py-4">Nama Pihak</th>
                  <th className="px-6 py-4">Kontak</th>
                  <th className="px-6 py-4">Alamat</th>
                </>
              )}

              <th className="px-6 py-4 text-center w-[10%]">Status</th>
              <th className="px-6 py-4 text-center w-24">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((item, idx) => (
              <tr
                key={item.id}
                className="hover:bg-blue-50/30 transition duration-150 group"
              >
                <td className="px-6 py-4 text-center text-gray-400 font-medium">
                  {idx + 1}
                </td>

                {/* 1. PRODUK */}
                {activeTab === "products" && (
                  <>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded text-primary">
                          <Box size={16} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500 font-mono">
                            {item.code}
                          </p>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            {item.brandHolder}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs space-y-1">
                        <p>
                          <span className="text-gray-400">Dagang:</span>{" "}
                          <span className="font-semibold text-gray-700">
                            {item.tradeName || "-"}
                          </span>
                        </p>
                        <p>
                          <span className="text-gray-400">Aktif:</span>{" "}
                          {item.activeIngredient || "-"}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {item.packaging || item.unit}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`font-bold ${item.stock < 10 ? "text-red-500" : "text-gray-700"}`}
                      >
                        {item.stock}
                      </span>{" "}
                      <span className="text-xs text-gray-400">{item.unit}</span>
                    </td>
                  </>
                )}

                {/* 2. CUSTOMERS & SUPPLIERS */}
                {(activeTab === "customers" || activeTab === "suppliers") && (
                  <>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2 rounded ${activeTab === "customers" ? "bg-orange-50 text-orange-600" : "bg-purple-50 text-purple-600"}`}
                        >
                          {activeTab === "customers" ? (
                            <Users size={16} />
                          ) : (
                            <Truck size={16} />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-400">
                            {item.contactPerson}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs space-y-1">
                        <div className="flex items-center gap-2">
                          <Phone size={12} className="text-gray-400" />{" "}
                          {item.phone || "-"}
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail size={12} className="text-gray-400" />{" "}
                          {item.email || "-"}
                        </div>
                      </div>
                    </td>
                    <td
                      className="px-6 py-4 text-xs text-gray-600 max-w-[200px] truncate"
                      title={item.address}
                    >
                      {item.address}
                    </td>
                  </>
                )}

                <td className="px-6 py-4 text-center">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleOpenModal("edit", item)}
                      className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="h-screen overflow-auto bg-gray-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 w-full">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
              Master Data
            </h2>
            <p className="text-gray-500 mt-1">
              Kelola data{" "}
              {activeTab === "products"
                ? "Produk & Inventori"
                : activeTab === "customers"
                  ? "Pelanggan"
                  : "Pemasok (Principal)"}
              .
            </p>
          </div>
          <button
            onClick={() => handleOpenModal("create")}
            className="bg-primary hover:bg-blue-800 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2 font-semibold transition hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus size={20} /> Tambah Data
          </button>
        </div>

        {/* TABS & CONTROLS */}
        <div className="bg-white p-3 rounded-2xl border border-gray-200 shadow-sm flex flex-col xl:flex-row justify-between gap-4 w-full items-center">
          <div className="flex p-1.5 bg-gray-100 rounded-xl w-full xl:w-auto overflow-x-auto no-scrollbar">
            {[
              { id: "products", label: "Produk", icon: Package },
              { id: "customers", label: "Konsumen", icon: Users },
              { id: "suppliers", label: "Supplier", icon: Truck },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-white text-primary shadow-md ring-1 ring-gray-100"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 w-full xl:max-w-md">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari data..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-transparent focus:border-primary/20 rounded-xl text-sm focus:ring-4 focus:ring-primary/10 focus:bg-white transition outline-none"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 w-full min-h-[400px]">
          {data.length > 0 ? (
            <RenderListView />
          ) : (
            <div className="flex flex-col items-center justify-center h-96 bg-white rounded-2xl border border-dashed border-gray-300 w-full">
              <div className="bg-gray-50 p-6 rounded-full mb-4">
                <Search size={48} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">
                Tidak ada data
              </h3>
              <p className="text-gray-500">Silakan tambahkan data baru.</p>
            </div>
          )}
        </div>

        {/* --- MODAL FORM --- */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <div
              className={`bg-white w-full rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 ${activeTab === "products" ? "max-w-2xl" : "max-w-lg"}`}
            >
              <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                  {modalMode === "create" ? (
                    <Plus size={20} className="text-primary" />
                  ) : (
                    <Edit size={20} className="text-blue-500" />
                  )}
                  {modalMode === "create" ? "Tambah Data Baru" : "Edit Data"}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-red-500 bg-white p-2 rounded-full shadow-sm hover:shadow transition"
                >
                  <X size={20} />
                </button>
              </div>

              <form
                onSubmit={handleSave}
                className="p-8 space-y-5 max-h-[80vh] overflow-y-auto"
              >
                {/* PRODUCTS FORM */}
                {activeTab === "products" && (
                  <>
                    <div className="grid grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Kode Barang
                        </label>
                        <input
                          value={formData.code}
                          onChange={(e) =>
                            setFormData({ ...formData, code: e.target.value })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-4 focus:ring-primary/10 outline-none"
                          placeholder="BRG-001"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Kategori
                        </label>
                        <input
                          value={formData.category}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              category: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Nama Produk (Sistem)
                      </label>
                      <input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-4 focus:ring-primary/10 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Nama Dagang (Excel)
                        </label>
                        <input
                          value={formData.tradeName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              tradeName: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Bahan Aktif
                        </label>
                        <input
                          value={formData.activeIngredient}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              activeIngredient: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Pemegang Merek
                      </label>
                      <input
                        value={formData.brandHolder}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            brandHolder: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Stok
                        </label>
                        <input
                          type="number"
                          value={formData.stock}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              stock: Number(e.target.value),
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Satuan
                        </label>
                        <input
                          value={formData.unit}
                          onChange={(e) =>
                            setFormData({ ...formData, unit: e.target.value })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                          placeholder="Pcs/Kg"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Kemasan
                        </label>
                        <input
                          value={formData.packaging}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              packaging: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                          placeholder="Box 24x"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* CUSTOMERS & SUPPLIERS FORM */}
                {(activeTab === "customers" || activeTab === "suppliers") && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Nama Pihak / Perusahaan
                      </label>
                      <input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-4 focus:ring-primary/10 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          Contact Person
                        </label>
                        <input
                          value={formData.contactPerson}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              contactPerson: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-500 uppercase">
                          No. Telepon / HP
                        </label>
                        <input
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-500 uppercase">
                        Alamat Lengkap
                      </label>
                      <textarea
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none"
                        rows="3"
                      />
                    </div>
                  </>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-xl px-4 py-2.5 outline-none bg-white"
                  >
                    <option>Aktif</option>
                    <option>Nonaktif</option>
                  </select>
                </div>

                <div className="pt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-blue-800 transition shadow-lg shadow-blue-500/30"
                  >
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MasterData;
