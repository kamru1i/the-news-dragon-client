import React from "react";
import qZone1 from "../../../assets/qZone1.png";
import qZone2 from "../../../assets/qZone2.png";
import qZone3 from "../../../assets/qZone3.png";

const QZone = () => {
  return (
    <div className="bg-body-tertiary border text-center mt-4 rounded p-3">
      <h4 className="text-start mb-3">Q-Zone</h4>
      <div className="d-flex flex-column gap-3">
        <img src={qZone1} alt="Swimming" className="img-fluid rounded" />
        <img src={qZone2} alt="Class" className="img-fluid rounded" />
        <img src={qZone3} alt="Playground" className="img-fluid rounded" />
      </div>
    </div>
  );
};

export default QZone;
