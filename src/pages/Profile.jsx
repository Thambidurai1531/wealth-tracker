const Profile = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">
        Profile Settings
      </h2>

      <div className="bg-white p-6 rounded shadow max-w-md">
        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Full Name"
        />

        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Email"
        />

        <input
          type="number"
          className="w-full border p-2 mb-3 rounded"
          placeholder="Monthly Income"
        />

        <select className="w-full border p-2 mb-3 rounded">
          <option>Low Risk</option>
          <option>Medium Risk</option>
          <option>High Risk</option>
        </select>

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Profile;
