import React from 'react';

const Sixth = () => {
  //const flowers = ["Rose", "Lily", "Tulip"];
  //  // or leave empty to test conditional
  const flowers=[]

  return (
    <div>
      <h2>Conditional + Looping</h2>
      {flowers.length > 0 ? (
        <ul>
          {flowers.map((flower, index) => (
            <li key={index}>{flower}</li>
          ))}
        </ul>
      ) : (
        <p>No flowers available.</p>
      )}
    </div>
  );
}

export default Sixth;
