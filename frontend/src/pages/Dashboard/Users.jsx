import { Building, Phone, User, UserPlus, Mail, Calendar, Edit, Trash2, Shield, Truck, Package, X } from "lucide-react";
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";

export default function Users() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "shipper",
    phone: "",
    company: ""
  });

  // Mock data for demonstration
  useEffect(() => {
    const mockUsers = [
      {
        _id: "1",
        name: "John Smith",
        email: "john@example.com",
        role: "shipper",
        phone: "+1-555-0123",
        company: "Smith Logistics",
        createdAt: "2024-01-15",
      },
      {
        _id: "2",
        name: "Sarah Johnson",
        email: "sarah@example.com",
        role: "carrier",
        phone: "+1-555-0124",
        company: "Fast Delivery Co.",
        createdAt: "2024-01-20",
      },
      {
        _id: "3",
        name: "Mike Wilson",
        email: "mike@example.com",
        role: "shipper",
        phone: "+1-555-0125",
        company: "Wilson Shipping",
        createdAt: "2024-02-01",
      },
      {
        _id: "4",
        name: "Lisa Brown",
        email: "lisa@example.com",
        role: "carrier",
        phone: "+1-555-0126",
        company: "Brown Transport",
        createdAt: "2024-02-10",
      },
    ];

    // Simulate API call
    setTimeout(() => {
      setUsers(mockUsers);
      setLoading(false);
    }, 1000);
  }, []);

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800 border-red-200";
      case "shipper":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "carrier":
        return "bg-green-100 text-green-800 border-green-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return <Shield className="h-4 w-4" />;
      case "shipper":
        return <Package className="h-4 w-4" />;
      case "carrier":
        return <Truck className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    
    // إنشاء مستخدم جديد
    const userToAdd = {
      _id: String(users.length + 1),
      ...newUser,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    // إضافة المستخدم إلى القائمة
    setUsers([...users, userToAdd]);
    
    // إغلاق النموذج وإعادة تعيين الحقول
    setIsAddUserModalOpen(false);
    setNewUser({
      name: "",
      email: "",
      role: "shipper",
      phone: "",
      company: ""
    });
    
    // عرض رسالة نجاح
    alert("تم إضافة المستخدم بنجاح!");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser({
      ...newUser,
      [name]: value
    });
  };

  const filteredUsers = users.filter((user) => {
    if (filter === "all") return true;
    return user.role === filter;
  });

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="animate-spin rounded-full border-4 border-t-4 border-blue-500 h-12 w-12"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* نموذج إضافة مستخدم جديد */}
      {isAddUserModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">إضافة مستخدم جديد</h2>
              <button 
                onClick={() => setIsAddUserModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <form onSubmit={handleAddUser} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                  <input
                    type="text"
                    name="name"
                    value={newUser.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    value={newUser.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الدور</label>
                  <select
                    name="role"
                    value={newUser.role}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="shipper">شاحن</option>
                    <option value="carrier">ناقل</option>
                    <option value="admin">مسؤول</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                  <input
                    type="tel"
                    name="phone"
                    value={newUser.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">الشركة</label>
                  <input
                    type="text"
                    name="company"
                    value={newUser.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="mt-8 flex justify-end space-x-3 space-x-reverse">
                <button
                  type="button"
                  onClick={() => setIsAddUserModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  إضافة مستخدم
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">إدارة المستخدمين</h1>
        <p className="text-gray-600">إدارة مستخدمي النظام وأدوارهم</p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700 border border-red-200">
          {error}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="mb-8 bg-white rounded-xl shadow-sm p-4 border border-gray-200">
        <div className="flex flex-wrap gap-4">
          {[
            { key: "all", label: "جميع المستخدمين", count: users.length },
            { key: "admin", label: "المسؤولون", count: users.filter(u => u.role === "admin").length },
            { key: "shipper", label: "الشاحنون", count: users.filter(u => u.role === "shipper").length },
            { key: "carrier", label: "الناقلون", count: users.filter(u => u.role === "carrier").length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center px-4 py-2 rounded-lg border transition-all ${
                filter === tab.key
                  ? "bg-blue-50 border-blue-500 text-blue-700 font-medium"
                  : "border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span>{tab.label}</span>
              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                filter === tab.key ? "bg-blue-200 text-blue-800" : "bg-gray-200 text-gray-700"
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              المستخدمون ({filteredUsers.length})
            </h3>
            <p className="text-sm text-gray-600 mt-1">قائمة بجميع مستخدمي النظام</p>
          </div>
          <button 
            onClick={() => setIsAddUserModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            <UserPlus className="h-4 w-4 ml-2" />
            إضافة مستخدم
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  المستخدم
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الدور
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  التواصل
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الشركة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاريخ الانضمام
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.name}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center mt-1">
                          <Mail className="h-3 w-3 ml-1" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getRoleColor(
                        user.role
                      )}`}
                    >
                      {getRoleIcon(user.role)}
                      <span className="mr-1 capitalize">
                        {user.role === "shipper" ? "شاحن" : 
                         user.role === "carrier" ? "ناقل" : 
                         user.role === "admin" ? "مسؤول" : user.role}
                      </span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500">
                      <Phone className="h-4 w-4 ml-1" />
                      {user.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 bg-gray-50 px-3 py-1 rounded-md border border-gray-200">
                      {user.company || "غير محدد"}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500 flex items-center">
                      <Calendar className="h-4 w-4 ml-1" />
                      {new Date(user.createdAt).toLocaleDateString('ar-EG')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center justify-end space-x-3 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-800 p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">لا يوجد مستخدمون</h3>
            <p className="mt-2 text-sm text-gray-500">
              {filter === "all"
                ? "لا يوجد مستخدمون في النظام حتى الآن."
                : `لا يوجد مستخدمون بدور "${filter}".`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}