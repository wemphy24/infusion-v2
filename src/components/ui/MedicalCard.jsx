import React from "react";

export default function MedicalCard({ person, type }) {
  return (
    <div className="rounded-sm bg-white overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image placeholder */}
      <div className="bg-bg-fog h-56 flex items-center justify-center p-8"></div>

      {/* Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          {person.name}
        </h3>
        <p className="text-body text-brand-green mb-3">{person.specialty}</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-caption">
            <span className="text-text-muted">License (STR)</span>
            <span className="text-text-secondary font-medium">
              {person.str}
            </span>
          </div>
          <div className="flex items-center justify-between text-caption">
            <span className="text-text-muted">Experience</span>
            <span className="text-text-secondary font-medium">
              {person.experience}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
