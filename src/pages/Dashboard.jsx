import React from 'react';
import { Users, Eye, FileText, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', views: 4000 },
  { name: 'Tue', views: 3000 },
  { name: 'Wed', views: 5000 },
  { name: 'Thu', views: 2780 },
  { name: 'Fri', views: 6890 },
  { name: 'Sat', views: 8390 },
  { name: 'Sun', views: 10490 },
];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="col-12 col-md-6 col-xl-3 mb-4">
    <div className="premium-card stat-card h-100 p-4">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <p className="text-muted mb-1 text-uppercase fw-bold" style={{ fontSize: '12px' }}>{title}</p>
          <h2 className="mb-2 fw-bold">{value}</h2>
          <span className={`badge bg-${color} bg-opacity-10 text-${color} rounded-pill`}>
            {trend}
          </span>
        </div>
        <div className={`p-3 rounded-circle bg-${color} bg-opacity-10 text-${color}`}>
          <Icon size={24} />
        </div>
      </div>
      <Icon className="stat-icon" />
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Overview</h2>
        <button className="btn btn-primary-custom d-flex align-items-center gap-2">
          <FileText size={18} /> Generate Report
        </button>
      </div>

      <div className="row">
        <StatCard title="Total Articles" value="1,245" icon={FileText} color="primary" trend="+12% this week" />
        <StatCard title="Total Views" value="842.5K" icon={Eye} color="success" trend="+28% this week" />
        <StatCard title="Active Users" value="8,943" icon={Users} color="info" trend="+5% this week" />
        <StatCard title="Engagement Rate" value="14.2%" icon={TrendingUp} color="warning" trend="+1.2% this week" />
      </div>

      <div className="row mt-2">
        <div className="col-12 col-xl-8 mb-4">
          <div className="premium-card p-4 h-100">
            <h5 className="fw-bold mb-4">Weekly Views Traffic</h5>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2e45" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1d2d', borderColor: '#2a2e45', color: '#f1f5f9' }}
                    itemStyle={{ color: '#e50914' }}
                  />
                  <Bar dataKey="views" fill="#e50914" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-12 col-xl-4 mb-4">
          <div className="premium-card p-4 h-100">
            <h5 className="fw-bold mb-4">Trending Now</h5>
            <div className="d-flex flex-column gap-3">
              {[
                { title: "AI Breakthrough Promises Faster Medical Diagnoses", category: "Tech", views: "145K" },
                { title: "Global Summit Reaches Historic Climate Agreement", category: "World", views: "120K" },
                { title: "Electric Vehicle Sales Surpass Gas Cars", category: "Business", views: "98K" },
                { title: "Champions League: Last Minute Goal Secures Victory", category: "Sports", views: "85K" }
              ].map((item, idx) => (
                <div key={idx} className="d-flex align-items-center justify-content-between p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                  <div>
                    <span className="badge bg-danger mb-2">{item.category}</span>
                    <h6 className="mb-0 text-truncate" style={{ maxWidth: '200px' }}>{item.title}</h6>
                  </div>
                  <div className="text-end">
                    <div className="text-muted small">Views</div>
                    <div className="fw-bold">{item.views}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
