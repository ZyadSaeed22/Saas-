import { Bell, Globe, Lock, Save, User } from "lucide-react";
import { useState } from "react";

// Mock useAuth hook for demo
const useAuth = () => ({
  user: { name: "John Doe", email: "john@example.com", phone: "+1234567890", company: "Acme Inc" }
});

export default function Settings() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    company: user?.company || "",
  });

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Notification preferences
  const [notificationPrefs, setNotificationPrefs] = useState({
    emailNotifications: true,
    pushNotifications: true,
    shipmentUpdates: true,
    marketingEmails: false,
  });

  // App preferences
  const [appPrefs, setAppPrefs] = useState({
    language: "en",
    darkMode: false,
    defaultView: "list",
  });

  // Handle profile form changes
  const handleProfileChange = (e) => {
    setProfileForm({
      ...profileForm,
      [e.target.name]: e.target.value,
    });
  };

  // Handle password form changes
  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value,
    });
  };

  // Handle notification toggles
  const handleNotificationToggle = (setting) => {
    setNotificationPrefs({
      ...notificationPrefs,
      [setting]: !notificationPrefs[setting],
    });
  };

  // Handle app preference changes
  const handleAppPrefChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setAppPrefs({
      ...appPrefs,
      [e.target.name]: value,
    });
  };

  // Save changes
  const handleSaveChanges = (e) => {
    e.preventDefault();
    setSaving(true);

    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account preferences and security</p>
        </div>

        {success && (
          <div className="mb-6 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-4 text-sm text-green-700 shadow-sm animate-pulse">
            <div className="flex items-center">
              <div className="h-2 w-2 bg-green-400 rounded-full mr-2"></div>
              Settings saved successfully!
            </div>
          </div>
        )}

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          <div className="flex border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <button
              onClick={() => setActiveTab("profile")}
              className={`px-6 py-4 text-sm font-medium transition-all duration-200 ${
                activeTab === "profile"
                  ? "border-b-3 border-blue-500 text-blue-600 bg-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
              }`}
            >
              <User className="inline h-4 w-4 mr-2" /> Profile
            </button>

            <button
              onClick={() => setActiveTab("security")}
              className={`px-6 py-4 text-sm font-medium transition-all duration-200 ${
                activeTab === "security"
                  ? "border-b-3 border-blue-500 text-blue-600 bg-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
              }`}
            >
              <Lock className="inline h-4 w-4 mr-2" /> Security
            </button>

            <button
              onClick={() => setActiveTab("notifications")}
              className={`px-6 py-4 text-sm font-medium transition-all duration-200 ${
                activeTab === "notifications"
                  ? "border-b-3 border-blue-500 text-blue-600 bg-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
              }`}
            >
              <Bell className="inline h-4 w-4 mr-2" /> Notifications
            </button>

            <button
              onClick={() => setActiveTab("preferences")}
              className={`px-6 py-4 text-sm font-medium transition-all duration-200 ${
                activeTab === "preferences"
                  ? "border-b-3 border-blue-500 text-blue-600 bg-white shadow-sm"
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
              }`}
            >
              <Globe className="inline h-4 w-4 mr-2" /> Preferences
            </button>
          </div>

          <div className="p-8">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div onSubmit={handleSaveChanges} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={profileForm.name}
                      onChange={handleProfileChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={profileForm.phone}
                      onChange={handleProfileChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={profileForm.company}
                      onChange={handleProfileChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    onClick={handleSaveChanges}
                    className="inline-flex items-center rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-all duration-200 transform hover:scale-105"
                  >
                    {saving ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </div>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div onSubmit={handleSaveChanges} className="space-y-6">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label
                      htmlFor="currentPassword"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Current Password
                    </label>
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      value={passwordForm.currentPassword}
                      onChange={handlePasswordChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label
                        htmlFor="newPassword"
                        className="block text-sm font-semibold text-gray-700"
                      >
                        New Password
                      </label>
                      <input
                        type="password"
                        id="newPassword"
                        name="newPassword"
                        value={passwordForm.newPassword}
                        onChange={handlePasswordChange}
                        className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="confirmPassword"
                        className="block text-sm font-semibold text-gray-700"
                      >
                        Confirm New Password
                      </label>
                      <input
                        type="password"
                        id="confirmPassword"
                        name="confirmPassword"
                        value={passwordForm.confirmPassword}
                        onChange={handlePasswordChange}
                        className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-100">
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Two-Factor Authentication
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Add an extra layer of security to your account
                      </p>
                      <button
                        type="button"
                        className="rounded-xl border border-amber-300 bg-white px-5 py-2.5 text-sm font-medium text-amber-700 shadow-sm hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 transition-all duration-200"
                      >
                        Set Up 2FA
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    onClick={handleSaveChanges}
                    className="inline-flex items-center rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-all duration-200 transform hover:scale-105"
                  >
                    {saving ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </div>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div onSubmit={handleSaveChanges} className="space-y-6">
                <div className="space-y-6">
                  <div className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="emailNotifications"
                        name="emailNotifications"
                        type="checkbox"
                        checked={notificationPrefs.emailNotifications}
                        onChange={() =>
                          handleNotificationToggle("emailNotifications")
                        }
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                      />
                    </div>
                    <div className="ml-4 text-sm">
                      <label
                        htmlFor="emailNotifications"
                        className="font-semibold text-gray-900 text-base"
                      >
                        Email Notifications
                      </label>
                      <p className="text-gray-600 mt-1">
                        Receive email notifications about your account and
                        shipments.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="pushNotifications"
                        name="pushNotifications"
                        type="checkbox"
                        checked={notificationPrefs.pushNotifications}
                        onChange={() =>
                          handleNotificationToggle("pushNotifications")
                        }
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                      />
                    </div>
                    <div className="ml-4 text-sm">
                      <label
                        htmlFor="pushNotifications"
                        className="font-semibold text-gray-900 text-base"
                      >
                        Push Notifications
                      </label>
                      <p className="text-gray-600 mt-1">
                        Receive push notifications on your browser.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="shipmentUpdates"
                        name="shipmentUpdates"
                        type="checkbox"
                        checked={notificationPrefs.shipmentUpdates}
                        onChange={() =>
                          handleNotificationToggle("shipmentUpdates")
                        }
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                      />
                    </div>
                    <div className="ml-4 text-sm">
                      <label
                        htmlFor="shipmentUpdates"
                        className="font-semibold text-gray-900 text-base"
                      >
                        Shipment Status Updates
                      </label>
                      <p className="text-gray-600 mt-1">
                        Get notified when your shipments change status.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="marketingEmails"
                        name="marketingEmails"
                        type="checkbox"
                        checked={notificationPrefs.marketingEmails}
                        onChange={() =>
                          handleNotificationToggle("marketingEmails")
                        }
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                      />
                    </div>
                    <div className="ml-4 text-sm">
                      <label
                        htmlFor="marketingEmails"
                        className="font-semibold text-gray-900 text-base"
                      >
                        Marketing Emails
                      </label>
                      <p className="text-gray-600 mt-1">
                        Receive marketing and promotional content.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    onClick={handleSaveChanges}
                    className="inline-flex items-center rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-all duration-200 transform hover:scale-105"
                  >
                    {saving ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </div>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === "preferences" && (
              <div onSubmit={handleSaveChanges} className="space-y-6">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <label
                      htmlFor="language"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Language
                    </label>
                    <select
                      id="language"
                      name="language"
                      value={appPrefs.language}
                      onChange={handleAppPrefChange}
                      className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 hover:border-gray-400"
                    >
                      <option value="en">English</option>
                      <option value="ar">Arabic</option>
                      <option value="fr">French</option>
                      <option value="es">Spanish</option>
                    </select>
                  </div>

                  <div className="flex items-start p-4 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                    <div className="flex items-center h-5 mt-1">
                      <input
                        id="darkMode"
                        name="darkMode"
                        type="checkbox"
                        checked={appPrefs.darkMode}
                        onChange={handleAppPrefChange}
                        className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                      />
                    </div>
                    <div className="ml-4 text-sm">
                      <label
                        htmlFor="darkMode"
                        className="font-semibold text-gray-900 text-base"
                      >
                        Dark Mode
                      </label>
                      <p className="text-gray-600 mt-1">
                        Use dark theme for the application interface.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-gray-700">
                      Default View
                    </label>
                    <div className="space-y-3">
                      <div className="flex items-center p-3 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                        <input
                          id="defaultView-list"
                          name="defaultView"
                          type="radio"
                          value="list"
                          checked={appPrefs.defaultView === "list"}
                          onChange={handleAppPrefChange}
                          className="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                        />
                        <label
                          htmlFor="defaultView-list"
                          className="ml-3 text-base font-medium text-gray-700"
                        >
                          List View
                        </label>
                      </div>
                      <div className="flex items-center p-3 rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                        <input
                          id="defaultView-map"
                          name="defaultView"
                          type="radio"
                          value="map"
                          checked={appPrefs.defaultView === "map"}
                          onChange={handleAppPrefChange}
                          className="h-5 w-5 border-gray-300 text-blue-600 focus:ring-blue-500 transition-all duration-200"
                        />
                        <label
                          htmlFor="defaultView-map"
                          className="ml-3 text-base font-medium text-gray-700"
                        >
                          Map View
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={saving}
                    onClick={handleSaveChanges}
                    className="inline-flex items-center rounded-xl border border-transparent bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-all duration-200 transform hover:scale-105"
                  >
                    {saving ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </div>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}