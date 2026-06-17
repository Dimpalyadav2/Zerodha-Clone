import React from 'react';

function Signup() {
    return ( 
        <div className='container mt-5 text-center'>
            <h1>Open a Zerodha account</h1>
            <p className='text-muted'>Excellent tools and personalized support for your investment journey.</p>
            <div className='row mt-5'>
                <div className='col-6'>
                    <img src='/media/signup.png' style={{width: "80%"}} />
                </div>
                <div className='col-6 p-5'>
                    <h3>Signup now</h3>
                    <p>Or track your existing application.</p>
                </div>
            </div>
        </div>
     );
}

export default Signup;