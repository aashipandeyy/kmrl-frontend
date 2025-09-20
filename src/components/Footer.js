// import React from 'react';

// const Footer = () => {
//   return (
//     <footer>
//       <div className="container">
//         <p>&copy; {new Date().getFullYear()} KMRL Document Intelligence Platform</p>
//         <p>Transforming Metro Operations Through AI</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-links">
          <a href="/">Sitemap</a> |
          <a href="/">Disclaimer</a> |
          <a href="/">Privacy Policy</a> |
          <a href="/">Contact Us</a>
        </div>
        <p>This site is designed, developed, and hosted by National Informatics Centre (NIC), Ministry of Electronics & Information Technology, Government of India.</p>
        <p>Last Updated: **{new Date().toLocaleDateString('en-GB')}**</p>
      </div>
    </footer>
  );
};

export default Footer;