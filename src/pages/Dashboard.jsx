import React, { useEffect, useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  LabelList,
} from "recharts";
import Sidebar from "../components/layout/SidebarDashboard";
import Header from "../components/layout/HeaderDashboard";
import { useFetchWithAuth } from "../utils/fetchWithAuth";
import { motion } from "framer-motion";


const topRequest = [
  { name: "Theressa Webb", value: 134 },
  { name: "Darlene Robertson", value: 122 },
  { name: "Annette Black", value: 111 },
  { name: "Darlene Robertson", value: 122 },
  { name: "Annette Black", value: 111 },
];

export default function DashboardIBM() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const fetchWithAuth = useFetchWithAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [user, setUser] = useState(null);
  const [activeFilter, setActiveFilter] = useState("Year");

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
  };

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&apikey=demo"
        );
        const json = await response.json();
        const timeSeries = json["Time Series (Daily)"];
        if (timeSeries) {
          const formattedData = Object.entries(timeSeries)
            .slice(0, 100)
            .reverse()
            .map(([date, value]) => ({
              date: new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              }),
              close: parseFloat(value["4. close"]),
            }));
          setData(formattedData);
        } else {
          setError("Data tidak tersedia dari API.");
        }
      } catch (error) {
        console.error("Gagal mengambil data", error);
        setError("Gagal mengambil data dari API.");
      }
    }

    async function fetchUser() {
      try {
        const res = await fetchWithAuth("https://dummyjson.com/auth/me");
        if (res && res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          console.warn("Gagal mengambil data user");
        }
      } catch (err) {
        console.error("Fetch error", err);
      }
    }

    fetchData();
    fetchUser();
  }, []);

  const filteredData = useMemo(() => {
    if (activeFilter === "Month") {
      return data.slice(-30);
    } else if (activeFilter === "Year") {
      const monthlyMap = new Map();

      data.forEach((d) => {
        const dateObj = new Date(d.date);
        const month = dateObj.toLocaleString("en-US", { month: "short" });
        const key = `${month}`;

        if (!monthlyMap.has(key)) {
          monthlyMap.set(key, { sum: 0, count: 0 });
        }
        const entry = monthlyMap.get(key);
        entry.sum += d.close;
        entry.count += 1;
      });

      const averagedData = Array.from(monthlyMap.entries()).map(([key, { sum, count }]) => ({
        date: key,
        close: parseFloat((sum / count).toFixed(2)),
      }));

      averagedData.sort((a, b) => new Date(a.date) - new Date(b.date));

      return averagedData;
    } else if (activeFilter === "Adv") {
      return data.filter((_, i) => i % 2 === 0);
    }
    return data;
  }, [activeFilter, data]);


  const handleSidebarLinkClick = (label) => {
    setActivePage(label);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar
        collapsed={collapsed}
        activePage={activePage}
        onLinkClick={handleSidebarLinkClick}
      />

      <main className="flex-1 p-6">
        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          activePage={activePage}
          user={user}
          showProfile={showProfile}
          setShowProfile={setShowProfile}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Request" value="208" />
          <StatCard title="Total Gateway" value="89" />
          <StatCard title="Total Source" value="622" />
          <StatCard title="Total User" value="120" />
        </div>

        <div className="relative bg-white rounded-xl shadow-sm p-6 mb-6 overflow-hidden">
          <div className="flex justify-between items-center mb-4 z-10 relative">
            <div>
              <p className="text-sm text-gray-500">Timeline</p>
              <h2 className="text-xl font-semibold text-gray-700">
                Data Timeline
              </h2>
            </div>
            <div className="flex space-x-2">
              <ChartFilter
                label="Month"
                active={activeFilter === "Month"}
                onClick={() => handleFilterChange("Month")}
              />
              <ChartFilter
                label="Year"
                active={activeFilter === "Year"}
                onClick={() => handleFilterChange("Year")}
              />
              <ChartFilter
                label="Adv"
                active={activeFilter === "Adv"}
                onClick={() => handleFilterChange("Adv")}
              />
            </div>
          </div>

          {error ? (
            <div className="text-red-500 text-sm mb-4">{error}</div>
          ) : (
            <div className="w-full h-72 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filteredData}>
                  <defs>
                    <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10 }}
                    minTickGap={5}
                    interval="preserveStartEnd"
                    height={60}
                  />
                  <YAxis tick={{ fontSize: 12 }} width={50} orientation="right" />
                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="close"
                    stroke="#3B82F6"
                    strokeWidth={2}
                    fill="url(#colorClose)"
                    name="Close Price"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="grid grid-cols-2 gap-4">
            <StatCardLarge title="Total Token" value="120" active />
            <StatCardLarge title="Total Active" value="90" />
            <StatCardLarge title="Total Revoke" value="12" />
            <StatCardLarge title="Total Expire" value="18" />
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">Top</p>
                <h2 className="text-xl font-semibold text-gray-700">Request</h2>
              </div>
              <div className="flex space-x-2">
                <ChartFilter label="Month" />
                <ChartFilter label="Year" active />
              </div>
            </div>

            {/* Custom Tailwind Horizontal Bar Chart with animation & hover */}
            <div className="space-y-4">
              {topRequest.map((item, index) => {
                const maxValue = Math.max(...topRequest.map((d) => d.value));
                const widthPercent = (item.value / maxValue) * 100;

                return (
                  <motion.div
                    key={`${item.name}-${index}`}
                    className="group"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.4, ease: "easeOut" }}
                  >
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>{item.name}</span>
                      <span>{item.value}</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3 relative overflow-hidden">
                      <motion.div
                        className="bg-primary h-3 rounded-full transition-all duration-700 ease-in-out transform group-hover:scale-y-110 group-hover:shadow-md"
                        style={{ width: `${widthPercent}%` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${widthPercent}%` }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                      ></motion.div>

                      {/* Tooltip (optional) */}
                      <div className="absolute right-0 -top-6 bg-primary text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {item.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Optional bottom labels */}
            <div className="mt-4 text-sm text-gray-400 flex justify-between">
              <span>0</span>
              <span>25k</span>
              <span>50k</span>
              <span>75k</span>
              <span>150k</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Komponen kecil
const StatCard = ({ title, value }) => (
  <div className="bg-white rounded-lg p-4 shadow-sm">
    <p className="text-gray-500 text-sm">{title}</p>
    <h3 className="text-xl font-semibold text-gray-800">{value}</h3>
    <p className="text-xs text-gray-400 mt-1">total of {title.toLowerCase()}</p>
  </div>
);

const StatCardLarge = ({ title, value, active }) => (
  <div
    className={`p-4 rounded-lg ${
      active ? "bg-primary text-white" : "bg-white shadow-sm"
    }`}
  >
    <p className={`text-sm ${active ? "text-white/80" : "text-gray-500"}`}>
      {title}
    </p>
    <h3 className="text-2xl font-bold">{value}</h3>
    <p
      className={`text-xs mt-1 ${active ? "text-white/60" : "text-gray-400"}`}
    >
      {title === "Total Expire"
        ? "total of expired tokens that are no longer active"
        : title === "Total Revoke"
        ? "total tokens that have been revoked"
        : title === "Total Active"
        ? "total of tokens that are still active and ready to use"
        : "the total of all types of existing tokens"}
    </p>
  </div>
);

const ChartFilter = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-1 rounded-full text-sm font-medium border ${
      active
        ? "bg-primary text-white border-t-primary"
        : "border-gray-300 text-gray-600 hover:bg-gray-100"
    }`}
  >
    {label}
  </button>
);
