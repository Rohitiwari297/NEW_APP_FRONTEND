import { useDispatch, useSelector } from 'react-redux';
import { getArticles } from '../features/article/articleSlicer';
import { getCategories } from '../features/category/categorySlicer';
import { getProfile as fetchUsers } from '../features/user/userSlicer';
import { useEffect } from 'react';
import { BarChart as BarChartIcon, FileText, TrendingUp, TrendingUpDown, Users } from 'lucide-react';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, color, trend, onClick }) => (
  <div className="col-12 col-md-6 col-xl-3 mb-4 ">
    <div className="premium-card stat-card h-100 p-4 " onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="d-flex justify-content-between align-items-start cursor-pointer">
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
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { articles } = useSelector((state) => state.article);
  const { categories } = useSelector((state) => state.category);
  const { users } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getArticles());
    dispatch(getCategories());
    dispatch(fetchUsers());
  }, [dispatch]);

  // Derived Stats
  const totalArticles = articles?.length || 0;
  const totalCategories = categories?.length || 0;
  const totalUsers = users?.length || 0;

  // Calculate total engagement (likes + comments)
  const totalLikes = articles?.reduce((acc, curr) => acc + (curr.likesCount || 0), 0) || 0;
  const totalComments = articles?.reduce((acc, curr) => acc + (curr.commentsCount || 0), 0) || 0;
  const totalEngagement = totalLikes + totalComments;

  // Trending Articles (fallback to latest if none marked trending)
  const trendingArticles = articles?.filter(a => a.isTrending).length > 0
    ? articles.filter(a => a.isTrending).slice(0, 4)
    : articles?.slice(0, 4) || [];

  // Chart Data (Mocking daily views as backend doesn't seem to have daily historical views data)
  const chartData = [
    { name: 'Mon', views: 400 },
    { name: 'Tue', views: 300 },
    { name: 'Wed', views: 200 },
    { name: 'Thu', views: 278 },
    { name: 'Fri', views: 189 },
    { name: 'Sat', views: 239 },
    { name: 'Sun', views: 349 },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Overview</h2>
        <button className="btn btn-primary-custom d-flex align-items-center gap-2">
          <FileText size={18} /> Generate Report
        </button>
      </div>

      <div className="row">
        <StatCard title="Total Articles" value={totalArticles} icon={FileText} color="primary" trend="+5% this week" onClick={() => navigate('/articles')} />
        <StatCard title="Engagement" value={totalEngagement} icon={TrendingUp} color="success" trend="+12% this week" />
        <StatCard title="System Users" value={totalUsers} icon={Users} color="info" trend="+2% this week" />
        <StatCard title="Sections" value={totalCategories} icon={TrendingUpDown} color="warning" trend="Live" />
      </div>

      <div className="row mt-2">
        <div className="col-12 col-xl-8 mb-4">
          <div className="premium-card p-4 h-100">
            <h5 className="fw-bold mb-4">Weekly Engagement Traffic</h5>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
              {trendingArticles.length > 0 ? trendingArticles.map((item, idx) => (
                <div key={item._id} className="d-flex align-items-center justify-content-between p-3 rounded-3" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                  <div>
                    <span className="badge bg-danger bg-opacity-25 text-danger border border-danger border-opacity-25 mb-2">
                      {typeof item.category === 'object' ? item.category?.catName : item.category}
                    </span>
                    <h6 className="mb-0 text-truncate" style={{ maxWidth: '200px' }}>{item.newsName}</h6>
                  </div>
                  <div className="text-end">
                    <div className="text-muted small">Likes</div>
                    <div className="fw-bold text-success">{item.likesCount || 0}</div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-4 text-muted small">No trending articles found.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
