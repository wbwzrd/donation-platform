import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Heart, Plus, BarChart3, MessageCircle, Edit, Eye } from 'lucide-react';
import './App.css';

// Mock data for campaigns
const mockCampaigns = [
  {
    id: 1,
    title: "Help Sarah's Medical Treatment",
    description: "Sarah needs urgent surgery to treat her heart condition. Your donation can save her life.",
    goal: 50000,
    raised: 32000,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
    category: "Medical",
    organizer: "Sarah's Family",
    endDate: "2024-12-31",
    comments: [
      { id: 1, name: "John D.", message: "Praying for Sarah's recovery!", date: "2024-08-10" },
      { id: 2, name: "Mary S.", message: "Stay strong Sarah!", date: "2024-08-09" }
    ]
  },
  {
    id: 2,
    title: "Community Garden Project",
    description: "Building a sustainable community garden to provide fresh produce for local families.",
    goal: 15000,
    raised: 8500,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
    category: "Community",
    organizer: "Green Thumbs Collective",
    endDate: "2024-11-30",
    comments: [
      { id: 3, name: "Tom G.", message: "This is such a great initiative!", date: "2024-08-08" }
    ]
  }
];

function App() {
  const [campaigns, setCampaigns] = useState(mockCampaigns);
  const [isAdmin, setIsAdmin] = useState(false);

  const toggleAdmin = () => setIsAdmin(!isAdmin);

  return (
    <Router>
      <div className="app">
        <header className="header">
          <div className="header-content">
            <Link to="/" className="logo">
              <Heart className="logo-icon" />
              <span>DonateForGood</span>
            </Link>
            <nav className="nav">
              <Link to="/" className="nav-link">Campaigns</Link>
              <Link to="/create" className="nav-link">Create Campaign</Link>
              <button onClick={toggleAdmin} className="admin-toggle">
                {isAdmin ? 'User Mode' : 'Admin Mode'}
              </button>
            </nav>
          </div>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<CampaignList campaigns={campaigns} isAdmin={isAdmin} />} />
            <Route path="/campaign/:id" element={<CampaignDetail campaigns={campaigns} setCampaigns={setCampaigns} isAdmin={isAdmin} />} />
            <Route path="/create" element={<CreateCampaign campaigns={campaigns} setCampaigns={setCampaigns} />} />
            <Route path="/edit/:id" element={<EditCampaign campaigns={campaigns} setCampaigns={setCampaigns} />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2024 DonateForGood. Making a difference, one donation at a time.</p>
        </footer>
      </div>
    </Router>
  );
}

// Campaign List Component
function CampaignList({ campaigns, isAdmin }) {
  return (
    <div className="campaign-list">
      <div className="hero-section">
        <h1>Make a Difference Today</h1>
        <p>Support causes that matter to you. Every donation counts towards building a better world.</p>
        <div style={{ marginTop: '2rem' }}>
          <span style={{ 
            display: 'inline-block', 
            background: 'rgba(255, 255, 255, 0.2)', 
            padding: '0.5rem 1rem', 
            borderRadius: '2rem', 
            fontSize: '0.875rem',
            border: '1px solid rgba(255, 255, 255, 0.3)'
          }}>
            🌟 {campaigns.length} Active Campaigns
          </span>
        </div>
      </div>
      
      <div className="campaigns-grid">
        {campaigns.map(campaign => (
          <div key={campaign.id} className="campaign-card">
            <img src={campaign.image} alt={campaign.title} className="campaign-image" />
            <div className="campaign-content">
              <h3>{campaign.title}</h3>
              <p className="campaign-description">{campaign.description}</p>
              <div className="campaign-stats">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(campaign.raised / campaign.goal) * 100}%` }}
                  ></div>
                </div>
                <div className="stats">
                  <span>${campaign.raised.toLocaleString()} raised</span>
                  <span>of ${campaign.goal.toLocaleString()} goal</span>
                </div>
              </div>
              <div className="campaign-meta">
                <span className="category">{campaign.category}</span>
                <span className="organizer">👤 by {campaign.organizer}</span>
              </div>
              <div className="campaign-actions">
                <Link to={`/campaign/${campaign.id}`} className="btn btn-primary">
                  <Eye size={16} />
                  View Details
                </Link>
                {isAdmin && (
                  <Link to={`/edit/${campaign.id}`} className="btn btn-secondary">
                    <Edit size={16} />
                    Edit
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Campaign Detail Component
function CampaignDetail({ campaigns, setCampaigns, isAdmin }) {
  const [campaign, setCampaign] = useState(null);
  const [showDonationForm, setShowDonationForm] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [donationAmount, setDonationAmount] = useState(25);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  useEffect(() => {
    const id = parseInt(window.location.pathname.split('/')[2]);
    const found = campaigns.find(c => c.id === id);
    setCampaign(found);
  }, [campaigns]);

  if (!campaign) return <div>Loading...</div>;

  const handleDonation = (e) => {
    e.preventDefault();
    // Simulate donation processing
    alert(`Thank you for your donation of $${donationAmount}! This is a demo - no actual payment will be processed.`);
    
    // Update campaign raised amount
    const updatedCampaign = { ...campaign, raised: campaign.raised + donationAmount };
    setCampaigns(campaigns.map(c => c.id === campaign.id ? updatedCampaign : c));
    setShowDonationForm(false);
    setDonationAmount(25);
    setCardDetails({ number: '', expiry: '', cvv: '', name: '' });
  };

  const addComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now(),
      name: 'Anonymous Donor',
      message: newComment,
      date: new Date().toISOString().split('T')[0]
    };
    
    const updatedCampaign = { ...campaign, comments: [comment, ...campaign.comments] };
    setCampaigns(campaigns.map(c => c.id === campaign.id ? updatedCampaign : c));
    setNewComment('');
  };

  const progressPercentage = (campaign.raised / campaign.goal) * 100;

  return (
    <div className="campaign-detail">
      <div className="campaign-header">
        <img src={campaign.image} alt={campaign.title} className="campaign-hero-image" />
        <div className="campaign-hero-content">
          <h1>{campaign.title}</h1>
          <p className="organizer">by {campaign.organizer}</p>
        </div>
      </div>

      <div className="campaign-body">
        <div className="campaign-main">
          <div className="campaign-description-full">
            <h2>About this campaign</h2>
            <p>{campaign.description}</p>
          </div>

          <div className="comments-section">
            <h3>Comments & Support</h3>
            <form onSubmit={addComment} className="comment-form">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Leave a message of support..."
                className="comment-input"
              />
              <button type="submit" className="btn btn-primary">Post Comment</button>
            </form>
            
            <div className="comments-list">
              {campaign.comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <strong>{comment.name}</strong>
                    <span className="comment-date">{comment.date}</span>
                  </div>
                  <p>{comment.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="campaign-sidebar">
          <div className="donation-card">
            <h3>Support this cause</h3>
            <div className="progress-section">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              <div className="stats">
                <span className="raised">${campaign.raised.toLocaleString()}</span>
                <span className="goal">raised of ${campaign.goal.toLocaleString()} goal</span>
                <span className="percentage">{progressPercentage.toFixed(1)}%</span>
              </div>
            </div>
            
            <button 
              onClick={() => setShowDonationForm(true)} 
              className="btn btn-primary btn-large"
            >
              💝 Donate Now
            </button>
          </div>

          <div className="campaign-info">
            <div className="info-item">
              <strong>Category:</strong> 
              <span className="category">{campaign.category}</span>
            </div>
            <div className="info-item">
              <strong>End Date:</strong> {campaign.endDate}
            </div>
            <div className="info-item">
              <strong>Organizer:</strong> {campaign.organizer}
            </div>
          </div>
        </div>
      </div>

      {showDonationForm && (
        <div className="donation-modal">
          <div className="donation-modal-content">
            <button 
              onClick={() => setShowDonationForm(false)} 
              className="close-btn"
            >
              ×
            </button>
            <h2>Make a Donation</h2>
            <form onSubmit={handleDonation} className="donation-form">
              <div className="form-group">
                <label>Donation Amount</label>
                <div className="amount-options">
                  {[25, 50, 100, 250, 500].map(amount => (
                    <button
                      key={amount}
                      type="button"
                      className={`amount-btn ${donationAmount === amount ? 'active' : ''}`}
                      onClick={() => setDonationAmount(amount)}
                    >
                      ${amount}
                    </button>
                  ))}
                  <input
                    type="number"
                    placeholder="Custom amount"
                    value={donationAmount === 25 ? '' : donationAmount}
                    onChange={(e) => setDonationAmount(parseInt(e.target.value) || 25)}
                    className="custom-amount"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  value={cardDetails.number}
                  onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>

                              <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                      placeholder="MM/YY"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                      placeholder="123"
                      required
                    />
                  </div>
                </div>

              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                  placeholder="John Doe"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary btn-large">
                💳 Donate ${donationAmount}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Create Campaign Component
function CreateCampaign({ campaigns, setCampaigns }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    goal: '',
    category: 'Medical',
    organizer: '',
    endDate: '',
    image: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCampaign = {
      id: Date.now(),
      ...formData,
      goal: parseInt(formData.goal),
      raised: 0,
      comments: []
    };
    setCampaigns([newCampaign, ...campaigns]);
    alert('Campaign created successfully!');
    setFormData({ title: '', description: '', goal: '', category: 'Medical', organizer: '', endDate: '', image: '' });
  };

  return (
    <div className="create-campaign">
      <div className="form-container">
        <h1>Create a New Campaign</h1>
        <form onSubmit={handleSubmit} className="campaign-form">
          <div className="form-group">
            <label>Campaign Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Enter campaign title"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Tell people about your cause..."
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fundraising Goal ($)</label>
              <input
                type="number"
                value={formData.goal}
                onChange={(e) => setFormData({...formData, goal: e.target.value})}
                placeholder="50000"
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Medical">Medical</option>
                <option value="Education">Education</option>
                <option value="Community">Community</option>
                <option value="Animal">Animal Welfare</option>
                <option value="Environment">Environment</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Organizer Name</label>
              <input
                type="text"
                value={formData.organizer}
                onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                placeholder="Your name or organization"
                required
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Campaign Image URL</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              placeholder="https://example.com/image.jpg"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-large">
            <Plus size={16} />
            Create Campaign
          </button>
        </form>
      </div>
    </div>
  );
}

// Edit Campaign Component
function EditCampaign({ campaigns, setCampaigns }) {
  const [campaign, setCampaign] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const id = parseInt(window.location.pathname.split('/')[2]);
    const found = campaigns.find(c => c.id === id);
    if (found) {
      setCampaign(found);
      setFormData({
        title: found.title,
        description: found.description,
        goal: found.goal.toString(),
        category: found.category,
        organizer: found.organizer,
        endDate: found.endDate,
        image: found.image
      });
    }
  }, [campaigns]);

  if (!campaign) return <div>Loading...</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedCampaign = {
      ...campaign,
      ...formData,
      goal: parseInt(formData.goal)
    };
    setCampaigns(campaigns.map(c => c.id === campaign.id ? updatedCampaign : c));
    alert('Campaign updated successfully!');
  };

  return (
    <div className="edit-campaign">
      <div className="form-container">
        <h1>Edit Campaign</h1>
        <form onSubmit={handleSubmit} className="campaign-form">
          <div className="form-group">
            <label>Campaign Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fundraising Goal ($)</label>
              <input
                type="number"
                value={formData.goal}
                onChange={(e) => setFormData({...formData, goal: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="Medical">Medical</option>
                <option value="Education">Education</option>
                <option value="Community">Community</option>
                <option value="Animal">Animal Welfare</option>
                <option value="Environment">Environment</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Organizer Name</label>
              <input
                type="text"
                value={formData.organizer}
                onChange={(e) => setFormData({...formData, organizer: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Campaign Image URL</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData({...formData, image: e.target.value})}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-large">
            <Edit size={16} />
            Update Campaign
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
