import React from 'react';

export const Status = ({ isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="status">
        <div className="spinner"></div>
        <p style={{marginTop: '15px'}}>Загрузка данных...</p>
      </div>
    );
  }
  if (error) {
    return <div className="status error">⚠️ {error}</div>;
  }
  return null;
};