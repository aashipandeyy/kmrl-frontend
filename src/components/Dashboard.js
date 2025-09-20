import React from 'react';

const Dashboard = ({ user, onLogout }) => {
    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3><i className="fas fa-tachometer-alt"></i> Dashboard</h3>
                </div>
                <nav className="sidebar-nav">
                    <a href="#" className="active"><i className="fas fa-home"></i> Home</a>
                    <a href="#"><i className="fas fa-file-alt"></i> My Documents</a>
                    <a href="#"><i className="fas fa-history"></i> Activity Log</a>
                    <a href="#"><i className="fas fa-cog"></i> Settings</a>
                </nav>
                <div className="sidebar-footer">
                     <button onClick={onLogout}><i className="fas fa-sign-out-alt"></i> Logout</button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-header">
                    <h1>{user.role} Dashboard</h1>
                    <p>Welcome, <strong>{user.name}</strong></p>
                </header>

                <div className="dashboard-grid">
                    {/* Column 1: Alerts and Upload */}
                    <div className="dashboard-col">
                        <div className="dashboard-card alerts-card">
                            <h3><i className="fas fa-bell"></i> Alerts & Notifications</h3>
                            <ul>
                                <li><span className="alert-high">High Priority:</span> Safety report XYZ-2025 requires immediate review.</li>
                                <li><span className="alert-medium">Medium:</span> Tender document ABC-2025 deadline is in 3 days.</li>
                                <li><span className="alert-low">Low:</span> Weekly performance summary is ready.</li>
                            </ul>
                        </div>

                        <div className="dashboard-card">
                            <h3><i className="fas fa-upload"></i> Upload & Process Document</h3>
                            <div className="upload-area">
                                <i className="fas fa-file-upload"></i>
                                <p>Drag & drop files here or click to select files</p>
                                <input type="file" />
                            </div>
                            <div className="processing-options">
                                <p>Choose processing options:</p>
                                <div className="options-group">
                                    <input type="checkbox" id="summarize" name="summarize" />
                                    <label htmlFor="summarize">Summarise</label>
                                </div>
                                <div className="options-group">
                                    <input type="checkbox" id="keywords" name="keywords" />
                                    <label htmlFor="keywords">Extract Keywords</label>
                                </div>
                                 <div className="options-group">
                                    <input type="checkbox" id="entities" name="entities" />
                                    <label htmlFor="entities">Extract Entities</label>
                                </div>
                            </div>
                             <div className="translation-options">
                                <label htmlFor="translate">Translate to:</label>
                                <select id="translate" name="translate">
                                    <option value="none">No Translation</option>
                                    <option value="en">English</option>
                                    <option value="ml">Malayalam</option>
                                </select>
                            </div>
                            <button className="submit-button process-btn">Process Document</button>
                        </div>
                    </div>

                    {/* Column 2: Recent Activity */}
                    <div className="dashboard-col">
                        <div className="dashboard-card recent-activity-card">
                            <h3><i className="fas fa-history"></i> Recent Activity</h3>
                            <ul className="activity-list">
                                <li>
                                    <i className="fas fa-file-check activity-icon success"></i>
                                    <div><strong>File:</strong> `safety_report_Q3.pdf`<br/><strong>Action:</strong> Summarization complete.</div>
                                    <span className="activity-time">5 mins ago</span>
                                </li>
                                <li>
                                    <i className="fas fa-file-upload activity-icon info"></i>
                                    <div><strong>File:</strong> `tender_notice_MetroPhase2.docx`<br/><strong>Action:</strong> Successfully uploaded by you.</div>
                                    <span className="activity-time">2 hours ago</span>
                                </li>
                                <li>
                                    <i className="fas fa-user-check activity-icon review"></i>
                                    <div><strong>User:</strong> Admin User<br/><strong>Action:</strong> Approved document `compliance_check.pdf`.</div>
                                    <span className="activity-time">1 day ago</span>
                                </li>
                                 <li>
                                    <i className="fas fa-exclamation-triangle activity-icon error"></i>
                                    <div><strong>File:</strong> `unreadable_scan.jpg`<br/><strong>Action:</strong> Processing failed. Low quality.</div>
                                    <span className="activity-time">2 days ago</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;