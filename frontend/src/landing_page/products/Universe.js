import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        {/* Section Heading */}
        <h1 className="fs-2 text-muted">The Zerodha Universe</h1>
        <p className="mt-3 fs-5">
          Extend your trading and investment experience even further with our partner platforms
        </p>

        {/* Partner Apps Grid */}
        <div className="row mt-5 p-5 g-5">
          <div className="col-4 p-3 mt-5">
            <img src="/media/smallcaseLogo.png" alt="smallcase" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Thematic investment platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="/media/streakLogo.png" alt="streak" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Algo & strategy platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="/media/sensibullLogo.svg" alt="sensibull" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Options trading platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="/media/zerodhaFundhouse.png" alt="fundhouse" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Asset management</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="/media/tijori.svg" alt="tijori" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Fundamental research platform</p>
          </div>
          <div className="col-4 p-3 mt-5">
            <img src="/media/dittoLogo.png" alt="ditto" style={{width: "60%"}} />
            <p className="text-small text-muted mt-3">Insurance advisor</p>
          </div>
        </div>

        {/* Call to Action Button */}
        <button
          className="p-2 btn btn-primary fs-5 fw-bold mt-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Sign up now
        </button>
      </div>
    </div>
  );
}

export default Universe;