const Dashboard = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

      {/* Financial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow">
          <h3>Total Balance</h3>
          <p className="text-green-600 text-xl font-bold">
            ₹2,50,000
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Income</h3>
          <p className="text-blue-600 text-xl font-bold">
            ₹50,000
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Expenses</h3>
          <p className="text-red-600 text-xl font-bold">
            ₹30,000
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Savings</h3>
          <p className="text-purple-600 text-xl font-bold">
            ₹20,000
          </p>
        </div>
      </div>

      {/* Goal Section */}
      <div className="bg-white p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">
          Goal Progress
        </h3>

        <div>
          <div className="flex justify-between">
            <span>Buy a Bike</span>
            <span>₹40,000 / ₹1,00,000</span>
          </div>

          <div className="w-full bg-gray-200 h-3 rounded mt-2">
            <div className="bg-green-500 h-3 rounded w-2/5"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
