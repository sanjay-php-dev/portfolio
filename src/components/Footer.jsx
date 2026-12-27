function Footer({ siteName = 'SK Tech' }) {
  return (
    <footer id="footer" className="footer">
      <div className="container copyright mt-4">

        
        <div className="row gy-4">

            <div className="col-lg-8">  
        <p>
          © <span>Copyright</span>
          <strong className="px-1 sitename">{siteName}.</strong>
          <span>All Rights Reserved.</span>
        </p>

        <div className="credits">
          Developed by{' '}
          <strong>
            <a href="/">{siteName}</a>
          </strong>
        </div>
        </div>

        <div className="col-lg-4 text-center">
            <div className="social-links d-flex float-end">
            <a href=""><i className="bi bi-linkedin"></i></a>
            <a href=""><i className="bi bi-github"></i></a>
            <a href=""><i className="bi bi-facebook"></i></a>
            <a href=""><i className="bi bi-instagram"></i></a>
            
          </div>
        </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer