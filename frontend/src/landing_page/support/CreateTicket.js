import React from "react";

function CreateTicket() {
  return (
    <div className="container py-5">
      <h3 className="fs-4 mb-5 text-muted fw-normal">To create a ticket, select a relevant topic</h3>
      
      <div className="row g-5">
        {/* Account Opening */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-solid fa-circle-plus me-2"></i> Account Opening
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">Getting Started</a>
            <a href="#" className="text-decoration-none text-primary">Online</a>
            <a href="#" className="text-decoration-none text-primary">Offline</a>
            <a href="#" className="text-decoration-none text-primary">Charges</a>
            <a href="#" className="text-decoration-none text-primary">Company, Partnership and HUF</a>
            <a href="#" className="text-decoration-none text-primary">Non Resident Indian (NRI)</a>
          </div>
        </div>

        {/* Your Zerodha Account */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-regular fa-user me-2"></i> Your Zerodha Account
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">Login help</a>
            <a href="#" className="text-decoration-none text-primary">Your Profile</a>
            <a href="#" className="text-decoration-none text-primary">Kite User manual</a>
            <a href="#" className="text-decoration-none text-primary">Console</a>
            <a href="#" className="text-decoration-none text-primary">Nomination</a>
            <a href="#" className="text-decoration-none text-primary">Transfer and conversion of shares</a>
          </div>
        </div>

        {/* Trading and Platforms */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-solid fa-chart-line me-2"></i> Trading and Platforms
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">Kite</a>
            <a href="#" className="text-decoration-none text-primary">Margins</a>
            <a href="#" className="text-decoration-none text-primary">Product and order types</a>
            <a href="#" className="text-decoration-none text-primary">Corporate actions</a>
            <a href="#" className="text-decoration-none text-primary">Kite API</a>
            <a href="#" className="text-decoration-none text-primary">Pi and other platforms</a>
          </div>
        </div>

        {/* Funds */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-solid fa-indian-rupee-sign me-2"></i> Funds
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">Fund withdrawal</a>
            <a href="#" className="text-decoration-none text-primary">Adding funds</a>
            <a href="#" className="text-decoration-none text-primary">Adding bank accounts</a>
            <a href="#" className="text-decoration-none text-primary">eMandates</a>
          </div>
        </div>

        {/* Console */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-solid fa-circle-notch me-2"></i> Console
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">IPO</a>
            <a href="#" className="text-decoration-none text-primary">Portfolio</a>
            <a href="#" className="text-decoration-none text-primary">Funds statement</a>
            <a href="#" className="text-decoration-none text-primary">Profile</a>
            <a href="#" className="text-decoration-none text-primary">Reports</a>
            <a href="#" className="text-decoration-none text-primary">Referral program</a>
          </div>
        </div>

        {/* Coin */}
        <div className="col-md-4">
          <h5 className="mb-4 fs-5 fw-normal text-dark">
            <i className="fa-solid fa-coins me-2"></i> Coin
          </h5>
          <div className="d-flex flex-column gap-2 ps-4">
            <a href="#" className="text-decoration-none text-primary">Understanding mutual funds</a>
            <a href="#" className="text-decoration-none text-primary">About Coin</a>
            <a href="#" className="text-decoration-none text-primary">Buying and Selling</a>
            <a href="#" className="text-decoration-none text-primary">Starting an SIP</a>
            <a href="#" className="text-decoration-none text-primary">Managing your portfolio</a>
            <a href="#" className="text-decoration-none text-primary">Coin app</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;