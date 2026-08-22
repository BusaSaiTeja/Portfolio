import React from 'react';

export function EducationCard({ edu }) {
  return (
    <div className="education-card">
      <div className="edu-header">
        <h4>{edu.degree}</h4>
        <span className="edu-year">{edu.year}</span>
      </div>
      <p className="edu-school">{edu.school}</p>
      <p className="edu-score">{edu.score}</p>
      {edu.coursework && (
        <div className="edu-coursework">
          {edu.coursework.map((course, i) => (
            <span key={i} className="course-pill">
              {course}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
