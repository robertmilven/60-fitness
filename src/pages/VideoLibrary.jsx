import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/pages.css';

const VideoLibrary = () => {
    const navigate = useNavigate();
    const [filters, setFilters] = useState({
        difficulty: 'all',
        focus: 'all'
    });

    const videos = [
        { id: 1, title: 'Morning Stretch', duration: '15 min', difficulty: 'Easy', focus: 'Flexibility' },
        { id: 2, title: 'Chair Cardio', duration: '20 min', difficulty: 'Moderate', focus: 'Cardio' },
        { id: 3, title: 'Balance Basics', duration: '10 min', difficulty: 'Easy', focus: 'Balance' },
        { id: 4, title: 'Strength for Arms', duration: '15 min', difficulty: 'Active', focus: 'Strength' },
    ];

    const filteredVideos = videos.filter(v => {
        if (filters.difficulty !== 'all' && v.difficulty.toLowerCase() !== filters.difficulty) return false;
        if (filters.focus !== 'all' && v.focus.toLowerCase() !== filters.focus) return false;
        return true;
    });

    return (
        <div className="page-container">
            <header className="page-header">
                <Button variant="secondary" size="small" onClick={() => navigate('/dashboard')}>
                    ← Back
                </Button>
                <h2>Workout Library</h2>
            </header>

            <div className="filters-container">
                <select
                    className="filter-select"
                    value={filters.difficulty}
                    onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
                >
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="moderate">Moderate</option>
                    <option value="active">Active</option>
                </select>

                <select
                    className="filter-select"
                    value={filters.focus}
                    onChange={(e) => setFilters({ ...filters, focus: e.target.value })}
                >
                    <option value="all">All Focus Areas</option>
                    <option value="flexibility">Flexibility</option>
                    <option value="cardio">Cardio</option>
                    <option value="balance">Balance</option>
                    <option value="strength">Strength</option>
                </select>
            </div>

            <div className="video-grid">
                {filteredVideos.map(video => (
                    <div key={video.id} className="video-card" onClick={() => navigate(`/workout/${video.id}`)}>
                        <div className="thumbnail-placeholder">▶</div>
                        <div className="video-info">
                            <h3>{video.title}</h3>
                            <p>{video.duration} • {video.difficulty}</p>
                            <span className="focus-tag">{video.focus}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VideoLibrary;
