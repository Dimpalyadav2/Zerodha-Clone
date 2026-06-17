import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5 p-5">
      <div className="row align-items-center">
        {/* Left Side: Image */}
        <div className="col-md-7 text-center">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>

        {/* Right Side: Text Content */}
        <div className="col-md-5 p-5">
          <h1 className="fs-2 mb-4">{productName}</h1>
          <p className="text-muted lh-lg fs-5">{productDescription}</p>
          
          <div className="mt-4">
            <a href={tryDemo} className="text-decoration-none me-5">
              Try demo <i className="fa-solid fa-arrow-right-long ms-1"></i>
            </a>
            <a href={learnMore} className="text-decoration-none">
              Learn more <i className="fa-solid fa-arrow-right-long ms-1"></i>
            </a>
          </div>

          <div className="mt-4 d-flex gap-3">
            <a href={googlePlay}>
              <img src="/media/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img src="/media/appstoreBadge.svg" alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;