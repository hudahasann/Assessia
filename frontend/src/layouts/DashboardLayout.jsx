export default function DashboardPage() {
  const stats = [
    { label: "Total Students", value: "1,284", change: "+12%", color: "cyan" },
    { label: "Average GPA", value: "3.42", change: "+0.08", color: "blue" },
    { label: "Attendance Rate", value: "87%", change: "+5%", color: "purple" },
    { label: "Total Courses", value: "24", change: "+3", color: "green" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1120] to-[#0a0f1a]">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white/5 border-r border-white/10 p-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-8">
            Assessia
          </h2>
          <nav className="space-y-2">
            {["Dashboard", "Students", "Courses", "Attendance", "Marks", "Reports"].map((item) => (
              <div key={item} className="p-3 rounded-xl hover:bg-white/10 cursor-pointer transition text-gray-300 hover:text-white">
                {item}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10">
              Admin
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {stats.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-gray-400 text-sm">{s.label}</p>
                <p className="text-3xl font-bold text-white mt-2">{s.value}</p>
                <p className={`text-${s.color}-400 text-sm mt-1`}>{s.change} from last month</p>
              </div>
            ))}
          </div>

          {/* Recent Students Table */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <h3 className="text-xl font-semibold mb-4">Recent Students</h3>
            <table className="w-full">
              <thead className="border-b border-white/10">
                <tr className="text-left text-gray-400">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Roll No</th>
                  <th className="pb-3">GPA</th>
                  <th className="pb-3">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "John Doe", roll: "CS001", gpa: 3.8, attendance: "92%" },
                  { name: "Jane Smith", roll: "CS002", gpa: 3.6, attendance: "88%" },
                  { name: "Mike Johnson", roll: "CS003", gpa: 3.9, attendance: "95%" }
                ].map((s, i) => (
                  <tr key={i} className="border-b border-white/5">
                    <td className="py-3">{s.name}</td>
                    <td className="py-3">{s.roll}</td>
                    <td className="py-3 text-cyan-400">{s.gpa}</td>
                    <td className="py-3 text-green-400">{s.attendance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}